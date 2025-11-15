import { Card } from 'antd';
import { ReactNode } from 'react';

interface PanelWrapperProps {
    children: ReactNode;
    title?: string;
    className?: string;
}

export const PanelWrapper = ({ children, title, className = '' }: PanelWrapperProps) => {
    return (
        <Card
            className={`${className}`}
            bodyStyle={{ padding: '16px', maxHeight: '635px' }}
        >
            {children}
        </Card>
    );
};
