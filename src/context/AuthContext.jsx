import { createContext, useContext, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../firebase/config';
import { useDispatch, useSelector } from 'react-redux';
import { setUser, setLoading, setError, clearError, logout as logoutAction } from '../store/slices/authSlice';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const dispatch = useDispatch();
  const authState = useSelector(state => state.auth);

  function signup(email, password) {
    dispatch(setLoading(true));
    dispatch(clearError());
    return createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = {
          uid: userCredential.user.uid,
          email: userCredential.user.email,
          displayName: userCredential.user.displayName,
        };
        dispatch(setUser(user));
        return userCredential;
      })
      .catch((error) => {
        dispatch(setError(error.message));
        throw error;
      });
  }

  function login(email, password) {
    dispatch(setLoading(true));
    dispatch(clearError());
    return signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = {
          uid: userCredential.user.uid,
          email: userCredential.user.email,
          displayName: userCredential.user.displayName,
        };
        dispatch(setUser(user));
        return userCredential;
      })
      .catch((error) => {
        dispatch(setError(error.message));
        throw error;
      });
  }

  function logout() {
    return signOut(auth)
      .then(() => {
        dispatch(logoutAction());
      })
      .catch((error) => {
        dispatch(setError(error.message));
        throw error;
      });
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const user = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          emailVerified: firebaseUser.emailVerified,
        };
        dispatch(setUser(user));
      } else {
        dispatch(logoutAction());
      }
      dispatch(setLoading(false));
    });

    return unsubscribe;
  }, [dispatch]);

  const value = {
    currentUser: authState.user,
    loading: authState.loading,
    error: authState.error,
    
    
    signup,
    login,
    logout,
    
   
    clearError: () => dispatch(clearError()),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}