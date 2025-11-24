/* eslint-disable @typescript-eslint/no-explicit-any */


import { LoadingOutlined } from '@ant-design/icons';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { Alert, Modal, Spin } from 'antd';
import { jwtDecode } from 'jwt-decode';
import moment from 'moment-timezone';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

import FingerprintJS from '@fingerprintjs/fingerprintjs';
import { isDemo } from '../config/config-front-end';
import { fetchServer2 } from '../fetchServer';



export type UserRole = 'admin' | 'user' | 'read_only';


export interface UserData {
  userName: string;
  userEmail: string;
  userAvatar?: string;
  customerId?: string | null;
  organizationId?: string | null;
  count?: number;
  region?: string;
  country?: string;

  role?: UserRole;
  from?: string;

  isPaid?: boolean;
  domains?: string[];


  isAdmin?: boolean;
  allDomainsOfAllOrganizations?: any[];

  createdAt?: Date;
  hasPassword?: boolean;
  status?: string;

  userId?: string;

  limit?: number;
  hasReachedLimit?: boolean;
}

export default function LoginModal() {

  const { setIsLoggedIn, setUserData } = useAuth();
  const [isLoadingGmail, setIsLoadingGmail] = useState(false);
  const [hasError, setHasError] = useState<string | null>(null);

  const timezone = moment.tz.guess();

  useEffect(() => {
    return () => {
      setHasError(null);
      setIsLoadingGmail(false);
      setUserData(null);
    };
  }, []);



  const getFingerprint = async () => {
    const fingerprint = await FingerprintJS.load()
    const result = await fingerprint.get()
    const borwserId = result.visitorId

    return borwserId
  }

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setHasError(null);

    const decoded: any = jwtDecode(credentialResponse.credential)
    const userData: UserData = {
      userName: decoded.name,
      userEmail: decoded.email,
      userAvatar: decoded.picture,
    }

    setIsLoadingGmail(true)
    setHasError(null)
    const response = await fetchServer2('/api/validateideaUser/gmail2', {
      ...userData,
      from: "validateidea.io",
      timezone: timezone,
      browserId: await getFingerprint(),
      userId: localStorage?.getItem('userId'),
      referrer: document.referrer
    })


    setIsLoadingGmail(false)



    if (response?.error) {
      setHasError(response?.error as string);
      return;
    }

    if (response) {
      setIsLoggedIn(true);
      setUserData(response as unknown as UserData);

      localStorage.setItem('userData', JSON.stringify(response))
      localStorage.setItem('userId', (response as unknown as UserData)?.userId ?? '')
      window.location.reload();
    }
  };

  const handleGoogleError = () => {
    console.error('Google Sign In Failed');
  };

  const disabledStyle = {
    pointerEvents: 'none',
    opacity: 0.5,
  } as React.CSSProperties;

  return (
    <>
      <Modal
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }}
        closeIcon={null}
        closable={false}
        maskClosable={false}
        open={true}
        footer={null}
        className="dark:bg-main-dark [&_.ant-modal-content]:p-0 [&_.ant-modal-content]:m-0 [&_.ant-modal-content]:bg-white [&_.ant-modal-content]:dark:bg-main-dark w-full [&_.ant-modal-close]:hover:bg-transparent [&_.ant-modal-content]:rounded-[24px] [&_.ant-modal-content]:overflow-hidden [&_.ant-modal-content]:shadow-2xl [&_.ant-modal-content]:border [&_.ant-modal-content]:border-gray-200/50 [&_.ant-modal-content]:dark:border-gray-700/50"
        width={500}
        style={{ top: '50%', transform: 'translateY(-50%)' }}
        title={null}
        bodyStyle={{ padding: 0 }}
      >
        <div className="flex flex-col">
          {/* Header Section */}
          <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 dark:from-blue-700 dark:via-purple-700 dark:to-pink-700 p-[48px] text-center overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute top-[-50px] right-[-50px] w-[250px] h-[250px] bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-[-50px] left-[-50px] w-[200px] h-[200px] bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-white/5 rounded-full blur-3xl"></div>

            <div className="relative z-10 flex justify-center mb-[24px]">
              <div className="w-[80px] h-[80px] bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 hover:rotate-6 transition-all duration-300">
                <svg className="w-[40px] h-[40px] text-gradient-to-br from-blue-500 to-purple-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </div>
            </div>
            <h2 className="relative z-10 text-[36px] font-extrabold text-white mb-[16px] tracking-tight leading-tight">Welcome to<br />Validate Idea.io</h2>
            <p className="relative z-10 text-white/90 text-[17px] font-medium">Sign in to start validating your ideas</p>
          </div>

          {/* Body Section */}
          <div className="p-[48px] bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-main-dark">
            <div style={isLoadingGmail || isDemo ? disabledStyle : {}} className="flex justify-center mb-[32px]">
              <GoogleOAuthProvider clientId="902432622838-5gmkjpcdii8od1loncnkjamphjjcm1iq.apps.googleusercontent.com">
                {isLoadingGmail ? (
                  <div className="flex flex-col items-center gap-[24px] py-[40px] min-w-[320px]">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl animate-pulse opacity-40"></div>
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl animate-pulse opacity-40" style={{ animationDelay: '0.5s' }}></div>
                      <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} className="relative z-10" />
                    </div>
                    <div className="text-center">
                      <p className="text-gray-900 dark:text-gray-50 font-bold text-[18px] mb-[8px]">Authenticating...</p>
                      <p className="text-gray-600 dark:text-gray-300 text-[15px]">This will only take a moment</p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full min-w-[320px]">
                    <div className="transform hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-xl rounded-[12px] overflow-hidden">
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={handleGoogleError}
                        useOneTap
                        theme="filled_blue"
                        text="continue_with"
                        shape="rectangular"
                        width="100%"
                      />
                    </div>
                  </div>
                )}
              </GoogleOAuthProvider>
            </div>

            {hasError && (
              <div className="mb-[28px] animate-in fade-in slide-in-from-top-3 duration-400">
                <Alert
                  message={hasError}
                  type="error"
                  showIcon
                  banner
                  className="rounded-[16px] border-0 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 shadow-md"
                />
              </div>
            )}

            {/* Footer Text */}
            <div className="mt-[24px] pt-[24px] border-t border-gray-200 dark:border-gray-700/50 text-center">
              <p className="text-[12px] text-gray-600 dark:text-gray-300 leading-relaxed">
                By continuing, you agree to our{' '}
                <span onClick={() => window.open('https://validateidea.io/legal/terms.html', '_blank')} className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline cursor-pointer font-semibold transition-colors">Terms of Service</span>
                {' '}and{' '}
                <span onClick={() => window.open('https://validateidea.io/legal/privacy.html', '_blank')} className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline cursor-pointer font-semibold transition-colors">Privacy Policy</span>
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
