import { FolderOutlined, GlobalOutlined, ProjectOutlined } from '@ant-design/icons';
import { Card, Col, Row, Statistic } from 'antd';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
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

            <br />

            {/* Submissions Over Time Chart */}
            <Card
                title={<span className={darkMode ? 'text-gray-200' : 'text-gray-800'}>Submissions Over Time</span>}
                className={darkMode ? 'bg-[#111111] border-[#1f1f1f] mt-6' : 'bg-white border-gray-200 mt-6'}
                style={{
                    background: darkMode ? '#111111' : '#ffffff',
                    borderColor: darkMode ? '#1f1f1f' : '#d9d9d9'
                }}
            >
                <div style={{ height: 400 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={[
                                { date: 'Jan 1', submissions: 12 },
                                { date: 'Jan 8', submissions: 19 },
                                { date: 'Jan 15', submissions: 25 },
                                { date: 'Jan 22', submissions: 31 },
                                { date: 'Jan 29', submissions: 28 },
                                { date: 'Feb 5', submissions: 35 },
                                { date: 'Feb 12', submissions: 42 },
                                { date: 'Feb 19', submissions: 38 },
                                { date: 'Feb 26', submissions: 45 },
                                { date: 'Mar 5', submissions: 52 },
                                { date: 'Mar 12', submissions: 48 },
                                { date: 'Mar 19', submissions: 55 }
                            ]}
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#333' : '#e0e0e0'} />
                            <XAxis
                                dataKey="date"
                                stroke={darkMode ? '#888' : '#666'}
                                style={{ fontSize: '12px' }}
                            />
                            <YAxis
                                stroke={darkMode ? '#888' : '#666'}
                                style={{ fontSize: '12px' }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: darkMode ? '#1f1f1f' : '#ffffff',
                                    border: `1px solid ${darkMode ? '#333' : '#d9d9d9'}`,
                                    borderRadius: '8px',
                                    color: darkMode ? '#fff' : '#000'
                                }}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="submissions"
                                stroke="#52c41a"
                                strokeWidth={2}
                                dot={{ fill: '#52c41a', r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    );
}