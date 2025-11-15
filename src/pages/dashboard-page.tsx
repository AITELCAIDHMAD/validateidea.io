import { FolderOutlined, GlobalOutlined, ProjectOutlined } from '@ant-design/icons';
import { Card, Col, Row, Statistic } from 'antd';
import { useTheme } from '../context/ThemeContext';

export default function DashboardPage() {
    const { darkMode } = useTheme();

    return (
        <div className="p-6 min-h-screen">
            <h1 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Dashboard</h1>
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={8}>
                    <Card
                        className={darkMode ? 'bg-[#111111] border-[#1f1f1f]' : 'bg-white border-gray-200'}
                        style={{
                            background: darkMode ? '#111111' : '#ffffff',
                            borderColor: darkMode ? '#1f1f1f' : '#d9d9d9'
                        }}
                    >
                        <Statistic
                            title={<span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Total Projects</span>}
                            value={0}
                            prefix={<FolderOutlined className="text-[#1677ff]" />}
                            valueStyle={{ color: '#1677ff' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={8}>
                    <Card
                        className={darkMode ? 'bg-[#111111] border-[#1f1f1f]' : 'bg-white border-gray-200'}
                        style={{
                            background: darkMode ? '#111111' : '#ffffff',
                            borderColor: darkMode ? '#1f1f1f' : '#d9d9d9'
                        }}
                    >
                        <Statistic
                            title={<span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Total Submissions</span>}
                            value={0}
                            prefix={<ProjectOutlined className="text-[#52c41a]" />}
                            valueStyle={{ color: '#52c41a' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={8}>
                    <Card
                        className={darkMode ? 'bg-[#111111] border-[#1f1f1f]' : 'bg-white border-gray-200'}
                        style={{
                            background: darkMode ? '#111111' : '#ffffff',
                            borderColor: darkMode ? '#1f1f1f' : '#d9d9d9'
                        }}
                    >
                        <Statistic
                            title={<span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Total Domains</span>}
                            value={0}
                            prefix={<GlobalOutlined className="text-[#fa8c16]" />}
                            valueStyle={{ color: '#fa8c16' }}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}