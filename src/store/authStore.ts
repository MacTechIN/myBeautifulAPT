import { create } from 'zustand';
import type { User as FirebaseUser } from 'firebase/auth';
import type { User as AppUser } from '../types';

interface AuthState {
    user: FirebaseUser | null;
    appUser: AppUser | null;
    setUser: (user: FirebaseUser | null) => void;
    setAppUser: (user: AppUser | null) => void;
    loading: boolean;
    setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    appUser: null,
    loading: true,
    setUser: (user) => set({ user }),
    setAppUser: (appUser) => set({ appUser }),
    setLoading: (loading) => set({ loading }),
}));
