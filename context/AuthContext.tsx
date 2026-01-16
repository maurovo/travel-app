import React, {createContext, PropsWithChildren, useContext, useEffect, useState} from 'react'
import { onAuthStateChanged, User, updatePassword } from 'firebase/auth';
import { auth } from '@/services/firebaseConfig';
import {FirebaseError} from '@firebase/app'

interface AuthContextType {
  user: User | null;
  loading: boolean;
  changePassword: (newPassword: string) => Promise<{ success: boolean; error?: string } | void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  changePassword: () => Promise.resolve({success: false, error: 'Not initialized'}),
})

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    onAuthStateChanged(auth, firebaseUser => {
      setUser(firebaseUser)
      setLoading(false)
    })
  }, [])

  const changePassword = async (newPassword: string) => {
    if (!auth.currentUser) return {success: false, error: 'Geen gebruiker ingelogd'}

    try {
      await updatePassword(auth.currentUser, newPassword)
      return {success: true}
    } catch (error: unknown) {
      if (error instanceof FirebaseError) {
        return {success: false, error: error.code}
      }
      return {success: false, error: 'Onbekende fout'}
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);