import { useMediaQuery } from 'react-responsive';

interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  screenWidth: number;
}

export const useDeviceDetection = (): DeviceInfo => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 });
  const isDesktop = useMediaQuery({ minWidth: 1024 });

  // Get screen width using window.innerWidth as fallback
  const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;

  return {
    isMobile,
    isTablet,
    isDesktop,
    screenWidth,
  };
};