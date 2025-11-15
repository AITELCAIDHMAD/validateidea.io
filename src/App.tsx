import {
  BarChartOutlined,
  CreditCardOutlined,
  DashboardOutlined,
  GlobalOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ProjectOutlined,
  SettingOutlined,
  UserOutlined,
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { Button, Dropdown, Layout, Menu } from 'antd'
import { lazy, Suspense, useState } from 'react'
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import { useTheme } from './context/ThemeContext'

const { Sider, Content } = Layout

const DashboardPage = lazy(() => import('./pages/dashboard-page'))
const ProjectPage = lazy(() => import('./pages/project-page'))
const SubmissionPage = lazy(() => import('./pages/submission-page'))
const DomainPage = lazy(() => import('./pages/domain-page'))
const SettingPage = lazy(() => import('./pages/setting-page'))
const AnalyticPage = lazy(() => import('./pages/analytic-page'))

type MenuItem = Required<MenuProps>['items'][number]

const items: MenuItem[] = [
  {
    key: '1',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: '2',
    icon: <ProjectOutlined />,
    label: 'Sumbission',
  },
  {
    key: '3',
    icon: <BarChartOutlined />,
    label: 'Analytics',
  },
  {
    key: '4',
    icon: <GlobalOutlined />,
    label: 'Domains',
  },
  {
    key: '5',
    icon: <SettingOutlined />,
    label: 'Settings',
  },
]

const profileMenuItems: MenuProps['items'] = [
  {
    key: 'billing',
    icon: <CreditCardOutlined />,
    label: 'Billing',
  },
  {
    key: 'logout',
    icon: <LogoutOutlined />,
    label: 'Logout',
    danger: true,
  },
]

function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const { darkMode } = useTheme()
  const handleMenuClick: MenuProps['onClick'] = (e) => {
    switch (e.key) {
      case '1':
        navigate('/')
        break
      case '2':
        navigate('/project')
        break
      case '3':
        navigate('/analytic')
        break
      case '4':
        navigate('/domain')
        break
      case '5':
        navigate('/setting')
        break
      default:
        break
    }
  }

  const handleProfileMenuClick: MenuProps['onClick'] = (e) => {
    switch (e.key) {
      case 'billing':
        console.log('Navigate to billing')
        // navigate('/billing')
        break
      case 'logout':
        console.log('Logout user')
        // Add logout logic here
        break
      default:
        break
    }
  }

  return (
    <Layout style={{ minHeight: '100vh', width: '100%' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} trigger={null}>
        <div style={{
          display: 'flex',
          justifyContent: collapsed ? 'center' : 'flex-end',
          padding: '16px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>

          {!collapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <img src="/logo.svg" alt="Logo" style={{ width: '24px', height: '24px' }} />
              <div className="text-sm text-centerfont-bold text-white">
                Validate Idea.io
              </div>
            </div>
          )}
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 32,
              height: 32,
              color: 'rgba(255, 255, 255, 0.85)',
            }}
          />
        </div>
        <Menu
          theme={darkMode ? 'dark' : 'light'}
          defaultSelectedKeys={['1']}
          mode="inline"
          items={items}
          onClick={handleMenuClick}
        />
        <div style={{ position: 'absolute', bottom: 0, width: '100%' }}>
          <Dropdown
            menu={{ items: profileMenuItems, onClick: handleProfileMenuClick }}
            placement="topLeft"
            trigger={['click']}
          >
            <div
              style={{
                padding: collapsed ? '16px 24px' : '16px',
                cursor: 'pointer',
                borderTop: darkMode ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: 'rgba(255, 255, 255, 0.85)',
              }}
            >
              <UserOutlined style={{ fontSize: '16px' }} />
              {!collapsed && <span>Profile</span>}
            </div>
          </Dropdown>
        </div>
      </Sider>
      <Layout style={{ width: '100%' }}>
        <Content style={{ margin: '16px', width: '100%' }}>
          <div style={{ padding: 24, minHeight: 360, background: '#fff', width: '100%' }}>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/project" element={<ProjectPage />} />
                <Route path="/submission" element={<SubmissionPage />} />
                <Route path="/domain" element={<DomainPage />} />
                <Route path="/setting" element={<SettingPage />} />
                <Route path="/analytic" element={<AnalyticPage />} />
              </Routes>
            </Suspense>
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
