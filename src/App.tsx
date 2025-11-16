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
  ProjectOutlined,
  VideoCameraOutlined
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { Button, Dropdown, Layout, Menu } from 'antd'
import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import DarkMode from './ui-components/DarkMode'
import ProfileComponent from './ui-components/ProfileComponent'

const { Sider, Content } = Layout

const DashboardPage = lazy(() => import('./pages/dashboard-page'))
const ProjectPage = lazy(() => import('./pages/project-page'))
const SubmissionPage = lazy(() => import('./pages/submission-page'))
const DomainPage = lazy(() => import('./pages/domain-page'))
const AnalyticPage = lazy(() => import('./pages/analytic-page/AnalyticPage'))
const RecordingPage = lazy(() => import('./pages/recording-page/RecordingPage'))

type MenuItem = Required<MenuProps>['items'][number]

const items: MenuItem[] = [
  {
    key: 'dashboard',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: 'project',
    icon: <FolderOutlined />,
    label: 'Projects',
  },
  {
    key: 'submission',
    icon: <ProjectOutlined />,
    label: 'Submissions',
  },
  {
    key: 'recording',
    icon: <VideoCameraOutlined />,
    label: 'Recordings',
  },
  {
    key: 'analytic',
    icon: <BarChartOutlined />,
    label: 'Analytics',
  },
  {
    key: 'domain',
    icon: <GlobalOutlined />,
    label: 'Domains',
  }
]

const profileMenuItems: MenuProps['items'] = [
  {
    key: 'dark-mode',
    icon: <DarkMode />,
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
  const [selectedKey, setSelectedKey] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { darkMode } = useTheme()
  const { logout } = useAuth()
  useEffect(() => {
    const pathToKeyMap: { [key: string]: string } = {
      '/dashboard': 'dashboard',
      '/project': 'project',
      '/submission': 'submission',
      '/recording': 'recording',
      '/analytic': 'analytic',
      '/domain': 'domain',
      '/setting': 'setting',
    }
    setTimeout(() => {
      setSelectedKey(pathToKeyMap[location.pathname] || 'dashboard')
    }, 0)
  }, [location.pathname])

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    switch (e.key) {
      case 'dashboard':
        navigate('/dashboard')
        break
      case 'project':
        navigate('/project')
        break
      case 'submission':
        navigate('/submission')
        break
      case 'recording':
        navigate('/recording')
        break
      case 'analytic':
        navigate('/analytic')
        break
      case 'domain':
        navigate('/domain')
        break
      case 'setting':
        navigate('/setting')
        break
      default:
        throw new Error(`Invalid menu key: ${e.key}`)
        break
    }
  }

  const handleProfileMenuClick = (e: any) => {

    if (e.key === 'dark-mode') {
      // Don't close the dropdown for dark mode toggle
      e.domEvent?.stopPropagation()
      return
    }

    switch (e.key) {
      case 'billing':
        window.open('https://billing.stripe.com/p/login/fZuaEYaL6fcocw6b5F4ko00', '_blank')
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17l-5-5" stroke={darkMode ? '#f5f5f5' : '#1a1a1a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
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
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17l-5-5" stroke={darkMode ? '#f5f5f5' : '#1a1a1a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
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
            menu={{ items: profileMenuItems, onClick: (e: any) => handleProfileMenuClick(e) }}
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
        <Content>
          <div className={` min-h-[360px] rounded-xl ${darkMode
            ? 'bg-[#111111] shadow-[0_4px_12px_rgba(0,0,0,0.5)] border border-[#1f1f1f]'
            : 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]'
            }`}>
            <Suspense fallback={<div className={darkMode ? 'text-[#e0e0e0]' : 'text-black'}>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<div className="text-center p-12"><h1 className="text-7xl font-bold text-[#999]">404</h1><p className="text-lg text-[#666]">Page not found</p></div>} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/project" element={<ProjectPage />} />
                <Route path="/submission" element={<SubmissionPage />} />
                <Route path="/domain" element={<DomainPage />} />
                <Route path="/analytic" element={<AnalyticPage />} />
                <Route path="/recording" element={<RecordingPage />} />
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
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
