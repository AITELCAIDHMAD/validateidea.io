/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  BarChartOutlined,
  CreditCardOutlined,
  DashboardOutlined,
  FolderOutlined,
  GlobalOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ProjectOutlined
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { Button, Dropdown, Layout, Menu } from 'antd'
import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { useTheme } from './context/ThemeContext'
import DarkMode from './ui-components/DarkMode'
import ProfileComponent from './ui-components/ProfileComponent'

const { Sider, Content } = Layout

const DashboardPage = lazy(() => import('./pages/dashboard-page'))
const ProjectPage = lazy(() => import('./pages/project-page'))
const SubmissionPage = lazy(() => import('./pages/submission-page'))
const DomainPage = lazy(() => import('./pages/domain-page'))
const SettingPage = lazy(() => import('./pages/setting-page'))
const AnalyticPage = lazy(() => import('./pages/analytic-page/AnalyticPage'))

type MenuItem = Required<MenuProps>['items'][number]

const items: MenuItem[] = [
  {
    key: '1',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: '2',
    icon: <FolderOutlined />,
    label: 'Projects',
  },
  {
    key: '3',
    icon: <ProjectOutlined />,
    label: 'Submissions',
  },
  {
    key: '4',
    icon: <BarChartOutlined />,
    label: 'Analytics',
  },
  {
    key: '5',
    icon: <GlobalOutlined />,
    label: 'Custom Domains',
  }
]

const profileMenuItems: MenuProps['items'] = [
  {
    key: 'dark-mode',
    icon: <DarkMode />,
    label: 'Dark Mode',
  },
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
  const [selectedKey, setSelectedKey] = useState('1')
  const navigate = useNavigate()
  const location = useLocation()
  const { darkMode } = useTheme()
  const { logout } = useAuth()
  useEffect(() => {
    const pathToKeyMap: { [key: string]: string } = {
      '/dashboard': '1',
      '/project': '2',
      '/submission': '3',
      '/analytic': '4',
      '/domain': '5',
      '/setting': '6',
    }
    setTimeout(() => {
      setSelectedKey(pathToKeyMap[location.pathname] || '1')
    }, 0)
  }, [location.pathname])

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    switch (e.key) {
      case '1':
        navigate('/dashboard')
        break
      case '2':
        navigate('/project')
        break
      case '3':
        navigate('/submission')
        break
      case '4':
        navigate('/analytic')
        break
      case '5':
        navigate('/domain')
        break
      case '6':
        navigate('/setting')
        break
      default:
        break
    }
  }

  const handleProfileMenuClick: MenuProps['onClick'] = (e: any) => {
    e.preventDefault()
    e.stopPropagation()

    console.log(e.key)
    switch (e.key) {
      case 'billing':
        console.log('Navigate to billing')
        // TODO handle stripe billing page
        break
      case 'logout':
        console.log('Logout user')
        logout()
        break
      default:
        break
    }
  }

  return (
    <Layout style={{ minHeight: '100vh', height: '100vh', background: darkMode ? '#0a0a0a' : '#f5f5f5' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        trigger={null}
        width={280}
        collapsedWidth={80}
        style={{
          background: darkMode ? '#111111' : '#ffffff',
          borderRight: darkMode ? '1px solid #1f1f1f' : '1px solid rgba(0, 0, 0, 0.06)',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          overflow: 'auto',
        }}
      >
        <div style={{
          display: 'flex',
          justifyContent: collapsed ? 'center' : 'space-between',
          alignItems: 'center',
          padding: collapsed ? '24px 16px' : '24px',
          borderBottom: darkMode ? '1px solid #1f1f1f' : '1px solid rgba(0, 0, 0, 0.06)',
          height: '80px',
        }}>
          {!collapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src="/logo.svg" alt="Logo" style={{ width: '32px', height: '32px' }} />
              <div style={{
                fontSize: '18px',
                fontWeight: 600,
                color: darkMode ? '#f5f5f5' : '#1a1a1a',
                letterSpacing: '-0.02em',
              }}>
                Validate Idea.io
              </div>
            </div>
          )}
          {collapsed && (
            <img src="/logo.svg" alt="Logo" style={{ width: '32px', height: '32px' }} />
          )}
          {!collapsed && (
            <Button
              type="text"
              icon={<MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '18px',
                width: 40,
                height: 40,
                color: darkMode ? '#a0a0a0' : 'rgba(0, 0, 0, 0.65)',
              }}
            />
          )}
        </div>
        {collapsed && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            padding: '16px 0',
            borderBottom: darkMode ? '1px solid #1f1f1f' : '1px solid rgba(0, 0, 0, 0.06)',
          }}>
            <Button
              type="text"
              icon={<MenuUnfoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '18px',
                width: 40,
                height: 40,
                color: darkMode ? '#a0a0a0' : 'rgba(0, 0, 0, 0.65)',
              }}
            />
          </div>
        )}
        <Menu
          theme={darkMode ? 'dark' : 'light'}
          selectedKeys={[selectedKey]}
          mode="inline"
          items={items}
          onClick={handleMenuClick}
          style={{
            border: 'none',
            fontSize: '15px',
            padding: '16px 8px',
            background: darkMode ? '#111111' : '#ffffff',
          }}
          className="[&_.ant-menu-item]:h-[48px] [&_.ant-menu-item]:leading-[48px] [&_.ant-menu-item]:rounded-lg [&_.ant-menu-item]:my-1 [&_.ant-menu-item-icon]:text-[18px]"
        />
        <div style={{ position: 'absolute', bottom: 0, width: '100%' }}>
          <Dropdown
            menu={{ items: profileMenuItems, onClick: handleProfileMenuClick }}
            placement="topLeft"
            trigger={['click']}
          >
            <div
              style={{
                padding: collapsed ? '20px 0' : '20px 24px',
                cursor: 'pointer',
                borderTop: darkMode ? '1px solid #1f1f1f' : '1px solid rgba(0, 0, 0, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'flex-start',
                gap: '12px',
                color: darkMode ? '#e0e0e0' : 'rgba(0, 0, 0, 0.85)',
                transition: 'all 0.2s',
                height: '72px',
                background: darkMode ? '#111111' : '#ffffff',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = darkMode ? '#1a1a1a' : 'rgba(0, 0, 0, 0.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = darkMode ? '#111111' : '#ffffff';
              }}
            >
              <ProfileComponent collapsed={collapsed} />
            </div>
          </Dropdown>
        </div>
      </Sider>
      <Layout style={{
        background: darkMode ? '#0a0a0a' : '#f5f5f5',
        marginLeft: collapsed ? 80 : 280,
        transition: 'margin-left 0.2s',
        height: '100vh',
        overflow: 'auto',
      }}>
        <Content style={{ margin: '24px' }}>
          <div style={{
            padding: 32,
            minHeight: 360,
            background: darkMode ? '#111111' : '#ffffff',
            borderRadius: '12px',
            boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.5)' : '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: darkMode ? '1px solid #1f1f1f' : 'none',
          }}>
            <Suspense fallback={<div style={{ color: darkMode ? '#e0e0e0' : '#000000' }}>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<div style={{ textAlign: 'center', padding: '48px' }}><h1 style={{ fontSize: '72px', fontWeight: 'bold', color: '#999' }}>404</h1><p style={{ fontSize: '18px', color: '#666' }}>Page not found</p></div>} />
                <Route path="/dashboard" element={<DashboardPage />} />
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
    <AuthProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
