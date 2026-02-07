import { initializeApp } from 'firebase/app';
import { getFirestore, enableMultiTabIndexedDbPersistence } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics'; // Added as user provided it, though not used in app logic yet

const firebaseConfig = {
    apiKey: "AIzaSyCpj_InylHVErGhYiuCJ_4-maGlqLPK1a4",
    authDomain: "mybeautifulapt-15feb.firebaseapp.com",
    projectId: "mybeautifulapt-15feb",
    storageBucket: "mybeautifulapt-15feb.firebasestorage.app",
    messagingSenderId: "290942923251",
    appId: "1:290942923251:web:4d936cb563e7d1b063a286",
    measurementId: "G-Y05K66JQEK"
};

const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app); // Initialized but currently unused in main logic

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

// 오프라인 지속성 활성화 (모바일 필수)
enableMultiTabIndexedDbPersistence(db).catch((err) => {
    if (err.code === 'failed-precondition') {
        console.warn('Persistence failed: Multiple tabs open');
    } else if (err.code === 'unimplemented') {
        console.warn('Persistence failed: Browser not supported');
    }
});

// 익명 인증 (간편 접근)
export const initAnonymousAuth = async () => {
    try {
        const result = await signInAnonymously(auth);
        return result.user;
    } catch (error) {
        console.error('Auth error:', error);
        throw error;
    }
};
