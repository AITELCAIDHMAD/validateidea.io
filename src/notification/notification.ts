import { toast, ToastOptions } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';




// Default toast configuration
const defaultOptions: ToastOptions = {
  position: 'top-right',
  theme: 'dark',
  autoClose: 3000,
  hideProgressBar: true,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  style: {
    zIndex: 9999999,
  },
  className: 'bg-white text-gray-800 dark:bg-main-dark2 dark:text-white border border-gray-200 dark:border-gray-700 shadow-lg',
  progressClassName: 'bg-white dark:bg-blue-400',
};


// Toast with dark mode support
export const showSuccess = (message: string, options?: ToastOptions) => {
  return toast.success(message, {
    ...defaultOptions,
    ...options,
    className: 'dark:bg-main-dark2 dark:text-white',
  });
}
export const showError = (message: string, options?: ToastOptions) => {
  return toast.error(message, {
    ...defaultOptions,
    ...options,
    className: 'dark:bg-main-dark2 dark:text-white',
  });
}

export const showInfo = (message: string, options?: ToastOptions) => {
  return toast.info(message, {
    ...defaultOptions,
    ...options,
    className: 'dark:bg-main-dark2 dark:text-white',
  });
}
export const showWarning = (message: string, options?: ToastOptions) => {
  return toast.warning(message, {
    ...defaultOptions,
    ...options,
    className: 'dark:bg-main-dark2 dark:text-white',
  });
}
// Custom toast with Ant Design styling
export const showCustom = (message: string, options?: ToastOptions) => {
  return toast(message, {
    ...defaultOptions,
    ...options,
    className: 'dark:bg-main-dark2 dark:text-white',
  });
}