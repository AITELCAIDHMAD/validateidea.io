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
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
        closeIcon={null}
        closable={false}
        maskClosable={false}
        open={true}
        footer={null}
        className="dark:bg-main-dark [&_.ant-modal-content]:p-0 [&_.ant-modal-content]:m-0 [&_.ant-modal-content]:bg-white [&_.ant-modal-content]:dark:bg-main-dark w-full [&_.ant-modal-close]:hover:bg-transparent [&_.ant-modal-content]:rounded-[16px] [&_.ant-modal-content]:overflow-hidden [&_.ant-modal-content]:shadow-2xl"
        width={480}
        style={{ top: '50%', transform: 'translateY(-50%)' }}
        title={null}
        bodyStyle={{ padding: 0 }}
      >
        <div className="flex flex-col">
          {/* Header Section */}
          <div className="relative bg-gradient-to-br from-orange-600 to-amber-600 dark:from-orange-700 dark:to-amber-700 p-[40px] text-center overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-[150px] h-[150px] bg-white/5 rounded-full blur-3xl"></div>

            <div className="relative z-10 flex justify-center mb-[20px]">
              <div className="w-[72px] h-[72px] bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300">
                <svg className="w-[36px] h-[36px] text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </div>
            </div>
            <h2 className="relative z-10 text-[32px] font-bold text-white mb-[12px] tracking-tight">Welcome to Validate Idea.io</h2>
            <p className="relative z-10 text-blue-50 text-[16px] font-medium">Sign in or sign up to continue</p>
          </div>

          {/* Body Section */}
          <div className="p-[40px] bg-white dark:bg-main-dark">
            <div style={isLoadingGmail || isDemo ? disabledStyle : {}} className="flex justify-center mb-[28px]">
              <GoogleOAuthProvider clientId="902432622838-5gmkjpcdii8od1loncnkjamphjjcm1iq.apps.googleusercontent.com">
                {isLoadingGmail ? (
                  <div className="flex flex-col items-center gap-[20px] py-[32px] min-w-[300px]">
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
                      <Spin indicator={<LoadingOutlined style={{ fontSize: 40 }} spin />} className="relative z-10" />
                    </div>
                    <div className="text-center">
                      <p className="text-gray-800 dark:text-gray-100 font-semibold text-[16px] mb-[6px]">Authenticating...</p>
                      <p className="text-gray-500 dark:text-gray-400 text-[14px]">Please wait a moment</p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full min-w-[300px]">
                    <div className="transform hover:scale-[1.02] transition-transform duration-200">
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
              <div className="mb-[24px] animate-in fade-in slide-in-from-top-2 duration-300">
                <Alert
                  message={hasError}
                  type="error"
                  showIcon
                  banner
                  className="rounded-[12px] border-0 bg-red-50 dark:bg-red-900/20 shadow-sm"
                />
              </div>
            )}

            {/* Footer Text */}
            <div className="mt-[20px] pt-[20px] border-t border-gray-100 dark:border-gray-700/50 text-center">
              <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
                By continuing, you agree to our{' '}
                <span onClick={() => window.open('https://validateidea.io/legal/terms.html', '_blank')} className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer font-medium">Terms of Service</span>
                {' '}and{' '}
                <span onClick={() => window.open('https://validateidea.io/legal/privacy.html', '_blank')} className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer font-medium">Privacy Policy</span>
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
