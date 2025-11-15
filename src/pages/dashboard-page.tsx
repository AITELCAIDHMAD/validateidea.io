import { FolderOutlined, ProjectOutlined } from '@ant-design/icons';
import { Card, Col, Row, Statistic } from 'antd';

export default function DashboardPage() {
    return (
        <div className="p-6 bg-white dark:bg-main-dark min-h-screen">
            <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Dashboard</h1>
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={8}>
                    <Card className="dark:bg-main-dark3 dark:border-gray-700">
                        <Statistic
                            title={<span className="dark:text-gray-300">Total Projects</span>}
                            value={0}
                            prefix={<FolderOutlined />}
                            valueStyle={{ color: '#1677ff' }}
                            className="dark:text-white"
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={8}>
                    <Card className="dark:bg-main-dark3 dark:border-gray-700">
                        <Statistic
                            title={<span className="dark:text-gray-300">Total Submissions</span>}
                            value={0}
                            prefix={<ProjectOutlined />}
                            valueStyle={{ color: '#52c41a' }}
                            className="dark:text-white"
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}