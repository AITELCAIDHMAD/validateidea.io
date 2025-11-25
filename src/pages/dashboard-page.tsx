import { FolderOutlined, GlobalOutlined, ProjectOutlined } from '@ant-design/icons';
import { Card, Col, Row, Skeleton, Statistic } from 'antd';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useGlobal } from '../context/globalContext';
import { useTheme } from '../context/ThemeContext';
import { fetchServer2 } from '../fetchServer';

export default function DashboardPage() {
    const { darkMode } = useTheme();
    const [stats, setStats] = useState<any>({
        countProject: 0,
        countSubmission: 0,
        countCustomDomain: 0,
        limitProject: 20,
    });
    const [chartData, setChartData] = useState<Array<{ period: string; count: number, domain: string }>>([]);
    const [loading, setLoading] = useState(true);


    const listDomainObject = useGlobal(state => state.listDomainObject);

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
                        limitProject: statsResponse.limitProject || 20,
                    });
                }


                const chartResponse: any = await fetchServer2('/api/validateideaSubmission/getSubmissionOverTime');

                if (chartResponse?.data) {
                    const formattedData = chartResponse.data.map((item: any) => ({
                        period: item.period,
                        count: item.count,
                        domain: listDomainObject.find(domain => domain._id === item.domain)?.domain || item.domain,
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
        <div className={`w-full h-full px-6 py-12 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20 overflow-auto`}>
            <div className="max-w-7xl mx-auto">
                <h1 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Dashboard Overview
                </h1>

                <Row gutter={[24, 24]}>
                    <Col xs={24} sm={12} lg={8}>
                        <Card
                            className={`${darkMode ? 'bg-[#111111] border-[#1f1f1f]' : 'bg-white border-gray-200'} shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl`}
                            style={{
                                background: darkMode ? '#111111' : '#ffffff',
                                borderColor: darkMode ? '#1f1f1f' : '#d9d9d9',
                                borderRadius: '12px'
                            }}
                            bordered={true}
                        >
                            {loading ? (
                                <Skeleton active paragraph={{ rows: 1 }} />
                            ) : (
                                <Statistic
                                    title={
                                        <div className="flex items-center gap-2">
                                            <FolderOutlined className="text-[#1677ff] text-lg" />
                                            <span className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Projects</span>
                                        </div>
                                    }
                                    value={stats.countProject}
                                    suffix={<span className="text-sm text-gray-500">/{stats.limitProject}</span>}
                                    valueStyle={{ color: '#1677ff', fontSize: '28px', fontWeight: 'bold' }}
                                />
                            )}
                        </Card>
                    </Col>
                    <Col xs={24} sm={12} lg={8}>
                        <Card
                            className={`${darkMode ? 'bg-[#111111] border-[#1f1f1f]' : 'bg-white border-gray-200'} shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl`}
                            style={{
                                background: darkMode ? '#111111' : '#ffffff',
                                borderColor: darkMode ? '#1f1f1f' : '#d9d9d9',
                                borderRadius: '12px'
                            }}
                            bordered={true}
                        >
                            {loading ? (
                                <Skeleton active paragraph={{ rows: 1 }} />
                            ) : (
                                <Statistic
                                    title={
                                        <div className="flex items-center gap-2">
                                            <ProjectOutlined className="text-[#52c41a] text-lg" />
                                            <span className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Submissions</span>
                                        </div>
                                    }
                                    value={stats.countSubmission}
                                    suffix={<span data-tooltip-id="global" data-tooltip-content="Unlimited" data-microtip-position="top" role="tooltip" data-microtip-delay="0" className="text-sm text-gray-500"> /∞</span>}
                                    valueStyle={{ color: '#52c41a', fontSize: '28px', fontWeight: 'bold' }}
                                />
                            )}
                        </Card>
                    </Col>
                    <Col xs={24} sm={12} lg={8}>
                        <Card
                            className={`${darkMode ? 'bg-[#111111] border-[#1f1f1f]' : 'bg-white border-gray-200'} shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl`}
                            style={{
                                background: darkMode ? '#111111' : '#ffffff',
                                borderColor: darkMode ? '#1f1f1f' : '#d9d9d9',
                                borderRadius: '12px'
                            }}
                            bordered={true}
                        >
                            {loading ? (
                                <Skeleton active paragraph={{ rows: 1 }} />
                            ) : (
                                <Statistic
                                    title={
                                        <div className="flex items-center gap-2">
                                            <GlobalOutlined className="text-[#fa8c16] text-lg" />
                                            <span className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Domains</span>
                                        </div>
                                    }
                                    value={stats.countCustomDomain}
                                    suffix={<span data-tooltip-id="global" data-tooltip-content="Unlimited" data-microtip-position="top" role="tooltip" data-microtip-delay="0" className="text-sm text-gray-500"> /∞</span>}
                                    valueStyle={{ color: '#fa8c16', fontSize: '28px', fontWeight: 'bold' }}
                                />
                            )}
                        </Card>
                    </Col>
                </Row>

                <br />
                <br />

                {/* Submissions Over Time Chart */}
                <Card
                    title={<span className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Submissions by Domain</span>}
                    className={`${darkMode ? 'bg-[#111111] border-[#1f1f1f]' : 'bg-white border-gray-200'} shadow-lg rounded-xl mt-8`}
                    style={{
                        background: darkMode ? '#111111' : '#ffffff',
                        borderColor: darkMode ? '#1f1f1f' : '#d9d9d9',
                        borderRadius: '12px'
                    }}
                    bordered={true}
                >
                    {loading ? (
                        <Skeleton active paragraph={{ rows: 8 }} />
                    ) : chartData.length === 0 ? (
                        <div style={{ height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span className={`text-base ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                No submission data available yet
                            </span>
                        </div>
                    ) : (
                        <div style={{ height: 400 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={chartData}
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#333' : '#e0e0e0'} />
                                    <XAxis
                                        dataKey="domain"
                                        stroke={darkMode ? '#888' : '#666'}
                                        style={{ fontSize: '12px' }}
                                    />
                                    <YAxis
                                        stroke={darkMode ? '#888' : '#666'}
                                        style={{ fontSize: '12px' }}
                                        allowDecimals={false}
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
                                    <Bar
                                        dataKey="count"
                                        name="Submissions"
                                        fill="#52c41a"
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}