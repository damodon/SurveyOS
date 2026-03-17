import { useState, useEffect, useCallback } from 'react';
import { signIn, signUp, signOut, confirmSignUp, getCurrentUser, fetchAuthSession, } from 'aws-amplify/auth';
import { authApi } from '../lib/api.js';
export function useAuth() {
    const [state, setState] = useState({ user: null, loading: true, error: null });
    const loadUser = useCallback(async () => {
        try {
            await getCurrentUser();
            const user = await authApi.me();
            setState({ user, loading: false, error: null });
        }
        catch {
            setState({ user: null, loading: false, error: null });
        }
    }, []);
    useEffect(() => { loadUser(); }, [loadUser]);
    const login = useCallback(async ({ username, password }) => {
        setState(s => ({ ...s, loading: true, error: null }));
        try {
            await signIn({ username, password });
            await loadUser();
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'Sign in failed';
            setState(s => ({ ...s, loading: false, error: message }));
            throw err;
        }
    }, [loadUser]);
    const register = useCallback(async ({ username, password, options }) => {
        setState(s => ({ ...s, loading: true, error: null }));
        try {
            const result = await signUp({ username, password, options });
            setState(s => ({ ...s, loading: false }));
            return result;
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'Sign up failed';
            setState(s => ({ ...s, loading: false, error: message }));
            throw err;
        }
    }, []);
    const confirmCode = useCallback(async (username, code) => {
        await confirmSignUp({ username, confirmationCode: code });
    }, []);
    const logout = useCallback(async () => {
        await signOut();
        setState({ user: null, loading: false, error: null });
    }, []);
    const syncAfterSignIn = useCallback(async (name) => {
        await fetchAuthSession();
        const cognitoUser = await getCurrentUser();
        await authApi.sync({
            cognitoId: cognitoUser.userId,
            email: cognitoUser.signInDetails?.loginId ?? '',
            name,
        });
        await loadUser();
    }, [loadUser]);
    return {
        user: state.user,
        loading: state.loading,
        error: state.error,
        login,
        register,
        confirmCode,
        logout,
        syncAfterSignIn,
    };
}
