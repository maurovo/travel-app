import { auth } from './firebaseConfig';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail
} from 'firebase/auth';

export const authService = {
  register: (email: string, pass: string) => createUserWithEmailAndPassword(auth, email, pass),
  login: (email: string, pass: string) => signInWithEmailAndPassword(auth, email, pass),
  logout: () => signOut(auth),
  async resetPassword(email: string) {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      console.error("Fout bij wachtwoord herstel:", error);
      throw error;
    }
  },
};