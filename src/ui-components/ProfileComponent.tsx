import { UserOutlined } from '@ant-design/icons';
import { Avatar } from 'antd';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface ProfileComponentProps {
    collapsed?: boolean;
}

export default function ProfileComponent({ collapsed = false }: ProfileComponentProps) {
    const { userData } = useAuth();
    const { darkMode } = useTheme();

    if (!userData) {
        return null;
    }

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: '8px',
            padding: collapsed ? '12px 0' : '12px',
        }}>
            <Avatar
                size={36}
                src={userData.userAvatar}
                icon={!userData.userAvatar && <UserOutlined />}
                style={{
                    backgroundColor: !userData.userAvatar ? '#1890ff' : undefined,
                }}
            />
            {!collapsed && (
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: darkMode ? '#e0e0e0' : 'rgba(0, 0, 0, 0.85)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}>
                        {userData.userName}
                    </div>
                    <div style={{
                        fontSize: '11px',
                        color: darkMode ? '#a0a0a0' : 'rgba(0, 0, 0, 0.45)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}>
                        {userData.userEmail}
                    </div>
                </div>
            )}
        </div>
    );
}
