import { Alert } from 'antd';
import { ReactNode } from 'react';

interface TopBannerProps {
    message: ReactNode;
    type?: 'success' | 'info' | 'warning' | 'error';
    showIcon?: boolean;
    closable?: boolean;
    className?: string;
    onClose?: () => void;
}

export default function TopBanner({
    message,
    type = 'info',
    showIcon = true,
    closable = true,
    className = '',
    onClose
}: TopBannerProps) {
    return (
            <Alert
                message={message}
                type={type}
                showIcon={showIcon}
                closable={closable}
                onClose={onClose}
                className={`m-4 mt-4 px-4 py-4 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-400 dark:border-yellow-600 rounded-lg ${className}`}
                banner
            />
    );
}
