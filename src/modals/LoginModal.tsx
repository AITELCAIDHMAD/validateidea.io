import { ArrowLeftOutlined, LoadingOutlined, LoginOutlined, UserAddOutlined } from '@ant-design/icons';
import { Turnstile } from '@marsidev/react-turnstile';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { Alert, Button, Divider, Input, Modal, Spin, Typography } from 'antd';
import { jwtDecode } from 'jwt-decode';
import moment from 'moment-timezone';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchServer2 } from '../fetchServer';

import FingerprintJS from '@fingerprintjs/fingerprintjs';
import { DEFAULT_PAGE, isDemo, isDevelopment, TURNSTILE_SITE_KEY } from '../config/config-front-end';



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
  const [openForgotPassword, setOpenForgotPassword] = useState(false);
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState(() => {
    if (isDemo) {
      return 'demo@bugrecorder.com';
    }
    else {
      return "";
    }
  });
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoadingGmail, setIsLoadingGmail] = useState(false);
  const [isLoadingEmail, setIsLoadingEmail] = useState(false);
  const [hasError, setHasError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [verificationCode, setVerificationCode] = useState('');
  const [showVerification, setShowVerification] = useState(false);

  const timezone = moment.tz.guess();

  useEffect(() => {
    return () => {
      setIsSignIn(true);
      setPassword('');
      setConfirmPassword('');
      setEmail('');
      setName('');
      setHasError(null);
      setIsLoadingEmail(false);
      setIsLoadingGmail(false);
      setUserData(null);
      setCaptchaToken(null);
      setVerificationCode('');
      setShowVerification(false);
    };
  }, []);

  const handleToggleMode = () => {
    setIsSignIn(!isSignIn);
    setPassword('');
    setConfirmPassword('');
    setShowVerification(false);
  };

  const handleNavigation = async () => {


    const response = await fetchServer2('/api/domain/list');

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

  const validateEmail = (email: string) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  const checkForAliasEmail = (email: string) => {
    // Check for common alias patterns like email+alias@domain.com or e.m.a.i.l@domain.com
    const plusAliasPattern = /\+/;
    const dotAliasPattern = /\.(?=.*@)/;

    const [localPart] = email.split('@');
    const hasPlusAlias = plusAliasPattern.test(localPart);
    const multipleDots = (localPart.match(/\./g) || []).length > 0;

    return hasPlusAlias || multipleDots;
  }

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e?.preventDefault();
    setHasError(null);

    if (!validateEmail(email)) {
      setHasError('Please enter a valid email address');
      return;
    }

    if (!captchaToken) {
      setHasError('Please complete the captcha verification');
      return;
    }

    // this used to update demo account
    if (isDevelopment && email === "demo@bugrecorder.com" && !window.location.href.includes('from=hmad')) {
      setHasError("This email is not allowed in production please use https://demo.bugrecorder.com");
      return;
    }

    setIsLoadingEmail(true);

    const response = await fetchServer2('/api/user/login', {
      userEmail: email,
      userName: name,
      userPassword: password,
      captchaToken: captchaToken,
      referrer: document.referrer
    })

    setIsLoadingEmail(false);

    if (response?.error) {
      setHasError(response?.error);
      return;
    }

    if (response) {
      setIsSignIn(true);
      setIsLoggedIn(true);
      setUserData(response);

      localStorage.setItem('userData', JSON.stringify(response))
      localStorage.setItem('userId', response?.userId)
      handleNavigation()
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e?.preventDefault();
    setHasError(null);

    if (showVerification) {
      setIsLoadingEmail(true);
      const response = await fetchServer2('/api/user/postRegister', {

        userEmail: email,
        verificationCode: verificationCode,
        userName: name,
        referrer: document.referrer

      });

      setIsLoadingEmail(false);

      if (response?.error) {
        setHasError(response?.error);
        return;
      }

      if (response) {
        setIsSignIn(true);
        setIsLoggedIn(true);
        setUserData(response);
        localStorage.setItem('userData', JSON.stringify(response))
        localStorage.setItem('userId', response?.userId);
        localStorage.setItem('userEmail', response?.userEmail);


        handleNavigation()
      }
      return;
    }

    if (!validateEmail(email)) {
      setHasError('Please enter a valid email address');
      return;
    }

    if (checkForAliasEmail(email)) {
      setHasError('Email aliases are not allowed. Please use your main email address.');
      return;
    }

    if (!isSignIn && password !== confirmPassword) {
      setHasError('Passwords do not match');
      return;
    }

    if (!captchaToken) {
      setHasError('Please complete the captcha verification');
      return;
    }

    setIsLoadingEmail(true);
    const response = await fetchServer2('/api/user/preRegister', {

      userName: name,
      userEmail: email,
      userPassword: password,
      from: "email",
      timezone: timezone,
      browserId: await getFingerprint(),
      userId: localStorage?.getItem('userId'),
      referrer: document.referrer

    })

    setIsLoadingEmail(false);

    if (response?.error) {
      setHasError(response?.error);
      return;
    }

    setShowVerification(true);
  };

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

    if (checkForAliasEmail(userData?.userEmail)) {
      setHasError('Email aliases are not allowed. Please use your main Google account email.');
      return;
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
      setHasError(response?.error);
      return;
    }

    if (response) {
      setIsSignIn(true);
      setIsLoggedIn(true);
      setUserData(response);

      localStorage.setItem('userData', JSON.stringify(response))
      localStorage.setItem('userId', response?.userId)
      handleNavigation()
    }
  };

  const handleGoogleError = () => {
    console.error('Google Sign In Failed');
  };

  const handleForgotPassword = () => {
    setOpenForgotPassword(true);
  }

  const handleCaptchaVerify = (token: string) => {
    setCaptchaToken(token);
    setHasError(null);
  };

  const handleCaptchaError = () => {
    setCaptchaToken(null);
    setHasError('Captcha verification failed. Please try again.');
  };

  const handleCaptchaExpire = () => {
    setCaptchaToken(null);
  };

  const handleBackToRegister = () => {
    setShowVerification(false);
    setVerificationCode('');
    setHasError(null);
    setCaptchaToken(null);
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
            {isSignIn ? 'Sign In' : (showVerification ? 'Verify Email' : 'Sign-up')}
          </div>
        }
        bodyStyle={{ padding: 0 }}
      >
        <div className="flex flex-col gap-[16px] p-[16px] rounded-[12px]">
          {isDemo && (
            <Alert
              message="Demo: Read Only"
              description={
                <div className="space-y-[8px]">
                  <p>
                    For Full Access, Please Switch to
                    <a className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 ml-[4px]" href="https://app.bugrecorder.com" target="_blank" rel="noopener noreferrer">
                      https://app.bugrecorder.com
                    </a>
                  </p>
                  <p>Email: demo@bugrecorder.com</p>
                  <p>Password: <Typography.Text copyable={{ text: "demo@bugRecorder123" }} className="dark:text-gray-300 cursor-pointer select-all">demo@bugRecorder123</Typography.Text></p>
                </div>
              }
              type="info"
              showIcon
              className="mb-[16px] shadow-sm"
            />
          )}

          <div style={isLoadingGmail || isDemo || !captchaToken || isLoadingEmail ? disabledStyle : {}} className="flex justify-center">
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

          <Divider className="my-[16px]">
            <Typography.Text type="secondary" className="text-gray-500 dark:text-gray-400">OR </Typography.Text>
          </Divider>

          <form autoComplete="on" onSubmit={isSignIn ? handleEmailSignIn : handleEmailSignUp} className="flex flex-col gap-[16px]">
            {!isSignIn && !showVerification && (
              <Input
                required
                placeholder="Name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-[40px] rounded-[4px]"
              />
            )}

            {!showVerification && (
              <>
                <Input
                  required
                  type="email"
                  id="email"
                  placeholder="Email Address"
                  autoComplete="email"
                  autoFocus
                  value={email}
                  title="Please enter a valid email address"
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-[40px] rounded-[4px]"
                />
                <Input.Password
                  required
                  placeholder="Password"
                  autoComplete={isSignIn ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-[40px] rounded-[4px]"
                  minLength={8}
                  title="Password must be at least 8 characters long"
                />
                {!isSignIn && (
                  <Input.Password
                    required
                    placeholder="Confirm Password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    minLength={8}
                    title="Password must be at least 8 characters long"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-[40px] rounded-[4px]"
                  />
                )}
              </>
            )}

            {!isSignIn && showVerification && (
              <>
                <Button
                  data-tooltip-id="global"
                  data-tooltip-content="Back to Sign Up"
                  onClick={handleBackToRegister}
                  icon={<ArrowLeftOutlined />}
                >
                  Back to Sign Up
                </Button>

                <Alert
                  message={`Please enter the verification code sent to ${email}`}
                  type="info"
                  showIcon
                  className="mb-[8px] rounded-[4px]"
                />
                <Input
                  type="number"
                  required
                  placeholder="Verification Code"
                  autoComplete="one-time-code"
                  value={verificationCode}
                  onChange={(e) => {
                    const numericValue = e.target.value?.trim()?.replace(/[^0-9]/g, '');
                    setVerificationCode(numericValue);
                  }}
                  className="h-[40px] rounded-[4px]"
                />
              </>
            )}

            {!showVerification && (
              <div className="flex justify-center my-[8px]">
                <Turnstile
                  siteKey={TURNSTILE_SITE_KEY}
                  onSuccess={handleCaptchaVerify}
                  onError={handleCaptchaError}
                  onExpire={handleCaptchaExpire}
                  className="flex justify-center"
                  options={{
                    theme: 'light',
                  }}
                />
              </div>
            )}

            <Button
              disabled={isLoadingEmail || isLoadingGmail || !captchaToken}
              data-tooltip-id="global"
              data-tooltip-content={isSignIn ? 'Sign In' : (showVerification ? 'Verify email' : 'Sign Up')}
              type="primary"
              htmlType="submit"
              block
              icon={isLoadingEmail ? <LoadingOutlined /> : isSignIn ? <LoginOutlined /> : <UserAddOutlined />}
            >
              {isLoadingEmail ? 'Loading...' : (isSignIn ? 'Sign In' : (showVerification ? 'Verify email' : 'Sign Up'))}
            </Button>
          </form>

          {!isSignIn && (
            <div className="text-center text-[12px] text-gray-500 dark:text-gray-400 mt-[8px]">
              By signing up, you agree to our{' '}
              <a className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300" href="https://bugrecorder.com/terms.html" target="_blank" rel="noopener noreferrer">
                Terms of Service
              </a>{' '}
              and{' '}
              <a className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300" href="https://bugrecorder.com/privacy.html" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>
            </div>
          )}

          <ul className="flex flex-col items-center w-full mt-[16px] space-y-[12px]">
            {isSignIn && (
              <li className="flex items-center justify-center w-full gap-[8px]">
                <span className="text-gray-600 dark:text-gray-300">Forgot your password?</span>
                <Button
                  type="link"
                  disabled={isLoadingEmail || isLoadingGmail || isDemo || !captchaToken}
                  onClick={handleForgotPassword}
                  className="px-[8px] py-[4px] h-auto font-medium text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
                  data-tooltip-id="global"
                  data-tooltip-content="Reset Password"
                >
                  Reset Password
                </Button>
              </li>
            )}

            <li className="flex items-center justify-center w-full gap-[8px]">
              <Typography.Text className="text-gray-600 dark:text-gray-300">
                {isSignIn ? "Don't have an account?" : "Already have an account?"}
              </Typography.Text>
              <Button
                type="link"
                disabled={isLoadingEmail || isLoadingGmail || isDemo || !captchaToken}
                onClick={handleToggleMode}
                className="px-[8px] py-[4px] h-auto font-medium text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
                data-tooltip-id="global"
                data-tooltip-content={isSignIn ? 'Sign Up' : 'Sign In'}
                icon={isSignIn ? <UserAddOutlined /> : <LoginOutlined />}
              >
                {isSignIn ? 'Sign Up' : 'Sign In'}
              </Button>
            </li>
          </ul>
        </div>
      </Modal>

      {openForgotPassword && (
        <ForgotPasswordModal
          onClose={() => setOpenForgotPassword(false)}
        />
      )}
    </>
  );
}
