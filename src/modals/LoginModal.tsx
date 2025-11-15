/* eslint-disable @typescript-eslint/no-explicit-any */


import { LoadingOutlined } from '@ant-design/icons';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { Alert, Modal, Spin } from 'antd';
import { jwtDecode } from 'jwt-decode';
import moment from 'moment-timezone';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchServer2 } from '../fetchServer';

import FingerprintJS from '@fingerprintjs/fingerprintjs';
import { DEFAULT_PAGE, isDemo } from '../config/config-front-end';



type UserRole = 'admin' | 'user' | 'read_only';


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

  isExpired?: boolean;
  domains?: string[];


  isAdmin?: boolean;
  allDomainsOfAllOrganizations?: any[];

  createdAt?: Date;
  hasPassword?: boolean;
  status?: string;

  userId?: string;
}

export default function LoginModal() {

  const { setIsLoggedIn, setUserData } = useAuth();
  const [isLoadingGmail, setIsLoadingGmail] = useState(false);
  const [hasError, setHasError] = useState<string | null>(null);
  const navigate = useNavigate();

  const timezone = moment.tz.guess();

  useEffect(() => {
    return () => {
      setHasError(null);
      setIsLoadingGmail(false);
      setUserData(null);
    };
  }, []);

  const handleNavigation = async () => {


    const response: any = await fetchServer2('/api/domain/list');

    if (response?.error) {
      return;
    }




    if (response?.domains?.length > 0) {
      // Check if the current URL is /login or /logout
      const currentPath = window?.location?.pathname;
      if (currentPath === '/login' || currentPath === '/logout') {
        // If on login or logout page, navigate to analytics
        navigate(`/${DEFAULT_PAGE}`);
        return;
      } else {
        navigate(currentPath);
        return;
      }
    }


    navigate('/setting/domain/?openModal=true');

  }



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
    const response = await fetchServer2('/api/user/gmail', {
      ...userData,
      from: "gmail",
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
      handleNavigation()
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
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
        closeIcon={null}
        closable={false}
        maskClosable={false}
        open={true}
        footer={null}
        className="dark:bg-main-dark [&_.ant-modal-content]:p-0 [&_.ant-modal-content]:m-0 [&_.ant-modal-content]:bg-white [&_.ant-modal-content]:dark:bg-main-dark w-full [&_.ant-modal-close]:hover:bg-transparent"
        width={600}
        style={{ top: 20 }}
        title={
          <div className="flex items-center justify-start bg-blue-50 dark:bg-blue-900 p-[16px] gap-[8px] rounded-[12px]">
            Sign In with Google
          </div>
        }
        bodyStyle={{ padding: 0 }}
      >
        <div className="flex flex-col gap-[16px] p-[16px] rounded-[12px]">
          <div style={isLoadingGmail || isDemo ? disabledStyle : {}} className="flex justify-center">
            <GoogleOAuthProvider clientId="980382913325-bdrojr94hshe8lj8k319janka5t9p6ml.apps.googleusercontent.com">
              {isLoadingGmail ? (
                <div className="flex items-center gap-[8px] py-[8px]">
                  <Spin indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
                  <span className="text-gray-600 dark:text-gray-300">Authenticating please wait...</span>
                </div>
              ) : (
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleError}
                  useOneTap
                  theme="filled_blue"
                  text="continue_with"
                  shape="rectangular"
                  width="100%"
                />
              )}
            </GoogleOAuthProvider>
          </div>

          {hasError && (
            <Alert
              message={hasError}
              type="error"
              showIcon
              banner
              className="rounded-[4px]"
            />
          )}
        </div>
      </Modal>


    </>
  );
}
