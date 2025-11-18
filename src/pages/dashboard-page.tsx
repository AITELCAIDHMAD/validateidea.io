import { FolderOutlined, GlobalOutlined, ProjectOutlined } from '@ant-design/icons';
import { Card, Col, Row, Statistic } from 'antd';
import { useEffect, useState } from 'react';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTheme } from '../context/ThemeContext';
import { fetchServer2 } from '../fetchServer';

export default function DashboardPage() {
    const { darkMode } = useTheme();
    const [stats, setStats] = useState<any>({
        countProject: 0,
        countSubmission: 0,
        countCustomDomain: 0
    });
    const [chartData, setChartData] = useState<Array<{ date: string; submissions: number }>>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                // Fetch stats
                const statsResponse: any = await fetchServer2('/api/validateideaDashboard/get');

                if (statsResponse) {
                    setStats({
                        countProject: statsResponse.countProject || 0,
                        countSubmission: statsResponse.countSubmission || 0,
                        countCustomDomain: statsResponse.countCustomDomain || 0,
                    });
                }

                // Fetch chart data - you'll need to pass projectId if required
                // For now, using a placeholder or you can modify the API to get all submissions
                const chartResponse: any = await fetchServer2('/api/validateideaDashboard/getSubmissionByProjectOverTime');

                if (chartResponse?.success && chartResponse?.data) {
                    const formattedData = chartResponse.data.map((item: any) => ({
                        date: new Date(item._id).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                        submissions: item.count,
                    }));
                    setChartData(formattedData || []);
                }
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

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
                            value={loading ? 0 : stats.countProject}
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
                            value={loading ? 0 : stats.countSubmission}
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
                            value={loading ? 0 : stats.countCustomDomain}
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
                            data={chartData}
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