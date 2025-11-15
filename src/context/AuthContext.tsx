/* eslint-disable @typescript-eslint/no-explicit-any */
;

import { createContext, useContext, useState } from 'react';
import { fetchServer2 } from '../fetchServer';
import LoginModal, { type UserData } from '../modals/LoginModal';




interface AuthContextType {
  isLoggedIn: boolean;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  userData: UserData | null;
  setUserData: (userData: UserData | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  userData: null,
  login: async () => { },
  setIsLoggedIn: () => { },
  setUserData: () => { },
  logout: async () => { },
});

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(JSON.parse(localStorage.getItem('userData') || '{}').userEmail ? true : false);
  const [userData, setUserData] = useState<any | null>(() => {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');

    if (userData && userData.userEmail) {
      return userData;
    }

    return null;
  });



  const login = async (email: string, password: string) => {
    // Make API call to login endpoint
    const response: any = await fetchServer2('/api/user/login', {
      email, password
    });

    if (response.error) return;

    const data = await response.json();

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    localStorage.setItem('userData', JSON.stringify(data.user));

    setIsLoggedIn(true);
    setUserData(data.user);
  };


  const logout = async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('userData');
    setIsLoggedIn(false);
    setUserData(null);
  };


  const publicRoutes = ['/private/reset-password', '/status/'];
  const isPublicRoute = publicRoutes.some(route => location.pathname.startsWith(route));


  if (isPublicRoute) {
    return children;
  }



  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, userData, setUserData, login, logout }}>
      {isLoggedIn == true ? children : (
        <>
          <LoginModal />
        </>
      )}
    </AuthContext.Provider>
  );
}
