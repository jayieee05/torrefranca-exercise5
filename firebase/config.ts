import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyDAV0GS3A_mv9d475AMYANIYEvugALLIqo',
  authDomain: 'exercise7-f5aaf.firebaseapp.com',
  projectId: 'exercise7-f5aaf',
  storageBucket: 'exercise7-f5aaf.firebasestorage.app',
  messagingSenderId: '298248725565',
  appId: '1:298248725565:web:ce6bb97cc244a34733b654',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const firebaseApp = app;
export const firebaseAuth = getAuth(app);

