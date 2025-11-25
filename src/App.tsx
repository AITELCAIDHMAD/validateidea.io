/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  BarChartOutlined,
  CreditCardOutlined,
  DashboardOutlined,
  DollarOutlined,
  FolderOutlined,
  FormOutlined,
  GlobalOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  QuestionCircleOutlined,
  VideoCameraOutlined
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { App as AntApp, Button, Drawer, Dropdown, Layout, Menu, Tooltip } from 'antd'
import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2-neutral'
import { AuthProvider, useAuth } from './context/AuthContext'
import { useGlobal } from './context/globalContext'
import { StartupProvider } from './context/startupContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import PricingModal from './modals/PricingModal'
import DarkMode from './ui-components/DarkMode'
import ProfileComponent from './ui-components/ProfileComponent'

const { Sider, Content } = Layout

const DashboardPage = lazy(() => import('./pages/dashboard-page'))
const ProjectPage = lazy(() => import('./pages/project-page'))
const SubmissionPage = lazy(() => import('./pages/submission-page'))
const DomainPage = lazy(() => import('./pages/domain-page'))
const AnalyticPage = lazy(() => import('./pages/analytic-page/AnalyticPage'))
const RecordingPage = lazy(() => import('./pages/recording-page/RecordingPage'))
const CreateProjectPage = lazy(() => import('./pages/create-project-page'))
const EditProjectPage = lazy(() => import('./pages/edit-project-page'))
type MenuItem = Required<MenuProps>['items'][number]

// Define routes configuration in one place
const routesConfig = [
  {
    key: 'dashboard',
    path: '/dashboard',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
    component: DashboardPage,
  },
  {
    key: 'project',
    path: '/project',
    icon: <FolderOutlined />,
    label: 'Projects',
    component: ProjectPage,
  },
  {
    key: 'submission',
    path: '/submission',
    icon: <FormOutlined />,
    label: 'Submissions',
    component: SubmissionPage,
  },
  {
    key: 'recording',
    path: '/recording',
    icon: <VideoCameraOutlined />,
    label: 'Recordings',
    component: RecordingPage,
  },
  {
    key: 'analytic',
    path: '/analytic',
    icon: <BarChartOutlined />,
    label: 'Analytics',
    component: AnalyticPage,
  },
  {
    key: 'domain',
    path: '/domain',
    icon: <GlobalOutlined />,
    label: 'Domains',
    component: DomainPage,
  },
  {
    key: 'create-project',
    path: '/project/create',
    icon: <GlobalOutlined />,
    label: 'Create Project',
    component: CreateProjectPage,
    hideInMenu: true,
    parentKey: 'project',
  },
  {
    key: 'edit-project',
    path: '/project/edit',
    icon: <GlobalOutlined />,
    label: 'Edit Project',
    component: EditProjectPage,
    hideInMenu: true,
    parentKey: 'project',
  },
]

// Generate menu items from routes config
const items: MenuItem[] = routesConfig.map((route) => {
  if (route.hideInMenu) return null
  return {
    key: route.key,
    icon: route.icon,
    label: route.label
  }
}).filter(Boolean) as MenuItem[]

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
    key: 'pricing',
    icon: <DollarOutlined />,
    label: 'Pricing',
  },
  {
    key: 'support',
    icon: <QuestionCircleOutlined />,
    label: 'Support',
  },
  {
    key: 'logout',
    icon: <LogoutOutlined />,
    label: 'Logout',
    danger: true,
  },
]

function AppLayout() {
  const collapsed = useGlobal((state) => state.collapsed)
  const setCollapsed = useGlobal((state) => state.setCollapsed)
  const [selectedKey, setSelectedKey] = useState('')
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { darkMode } = useTheme()
  const { logout } = useAuth()
  const [showPricingModal, setShowPricingModal] = useState(false)

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    // Generate path to key map from routes config
    const pathToKeyMap: { [key: string]: string } = routesConfig.reduce((acc, route) => {
      acc[route.path] = route.key
      return acc
    }, {} as { [key: string]: string })

    setTimeout(() => {
      const currentRoute = routesConfig.find(r => r.path === location.pathname)
      const keyToSelect = currentRoute?.parentKey || pathToKeyMap[location.pathname] || 'dashboard'
      setSelectedKey(keyToSelect)
    }, 0)
  }, [location.pathname])

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    // Find route by key and navigate
    const route = routesConfig.find(r => r.key === e.key)
    if (route) {
      navigate(route.path)
      // Close mobile drawer after navigation
      if (isMobile) {
        setMobileDrawerOpen(false)
      }
    } else {
      throw new Error(`Invalid menu key: ${e.key}`)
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
      case 'support':


        return Swal.fire({
          title: 'Support Email',
          html: 'please contact support@validateidea.io',
          icon: 'info',
          confirmButtonText: 'OK',
          confirmButtonColor: '#3B82F6',
        });

        break
      case 'logout':
        console.log('Logout user')
        logout()
        break;
      case 'pricing':
        setShowPricingModal(true)
        break
      default:
        break
    }
  }

  const renderSidebarContent = (isDrawer = false) => (
    <>
      <div style={{
        display: 'flex',
        justifyContent: (isDrawer || !collapsed) ? 'space-between' : 'center',
        alignItems: 'center',
        padding: (isDrawer || !collapsed) ? '24px' : '24px 16px',
        borderBottom: darkMode ? '1px solid #1f1f1f' : '1px solid rgba(0, 0, 0, 0.06)',
        height: '80px',
      }}>
        {(isDrawer || !collapsed) && (
          <div className='cursor-pointer' onClick={() => {
            navigate('/dashboard')
            if (isDrawer) setMobileDrawerOpen(false)
          }} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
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

        {collapsed && !isDrawer && (
          <svg onClick={() => navigate('/dashboard')} className='cursor-pointer' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 6L9 17l-5-5" stroke={darkMode ? '#f5f5f5' : '#1a1a1a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {!collapsed && !isDrawer && (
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
      {collapsed && !isDrawer && (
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
              padding: (collapsed && !isDrawer) ? '20px 0' : '20px 24px',
              cursor: 'pointer',
              borderTop: darkMode ? '1px solid #1f1f1f' : '1px solid rgba(0, 0, 0, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: (collapsed && !isDrawer) ? 'center' : 'flex-start',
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
            <ProfileComponent collapsed={collapsed && !isDrawer} />
          </div>
        </Dropdown>
      </div>
    </>
  )

  return (
    <Layout style={{ minHeight: '100vh', height: '100vh', background: darkMode ? '#0a0a0a' : '#f5f5f5' }}>
      {/* Mobile Header */}
      {isMobile && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '64px',
          background: darkMode ? '#111111' : '#ffffff',
          borderBottom: darkMode ? '1px solid #1f1f1f' : '1px solid rgba(0, 0, 0, 0.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          zIndex: 1000,
        }}>
          <Button
            type="text"
            icon={<MenuUnfoldOutlined />}
            onClick={() => setMobileDrawerOpen(true)}
            style={{
              fontSize: '20px',
              width: 40,
              height: 40,
              color: darkMode ? '#a0a0a0' : 'rgba(0, 0, 0, 0.65)',
            }}
          />
          <div className='cursor-pointer' onClick={() => navigate('/dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17l-5-5" stroke={darkMode ? '#f5f5f5' : '#1a1a1a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{
              fontSize: '16px',
              fontWeight: 600,
              color: darkMode ? '#f5f5f5' : '#1a1a1a',
              letterSpacing: '-0.02em',
            }}>
              Validate Idea.io
            </div>
          </div>
          <div style={{ width: 40 }} />
        </div>
      )}

      {/* Mobile Drawer */}
      {isMobile && (
        <Drawer
          placement="left"
          onClose={() => setMobileDrawerOpen(false)}
          open={mobileDrawerOpen}
          closable={false}
          width={280}
          styles={{
            body: { padding: 0, background: darkMode ? '#111111' : '#ffffff' },
            header: { display: 'none' }
          }}
        >
          <div style={{ height: '100%', position: 'relative', background: darkMode ? '#111111' : '#ffffff' }}>
            {renderSidebarContent(true)}
          </div>
        </Drawer>
      )}

      {/* Desktop Sidebar */}
      {!isMobile && (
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
          {renderSidebarContent(false)}
        </Sider>
      )}

      <Layout style={{
        background: darkMode ? '#0a0a0a' : '#f5f5f5',
        marginLeft: isMobile ? 0 : (collapsed ? 80 : 280),
        marginTop: isMobile ? '64px' : 0,
        transition: 'margin-left 0.2s',
        height: isMobile ? 'calc(100vh - 64px)' : '100vh',
        overflow: 'auto',
      }}>
        <Content>
          <div className={`w-full h-full ${isMobile ? 'px-1 py-1' : 'px-6 py-12'} bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20 overflow-auto`}>
            <Suspense fallback={<div className={darkMode ? 'text-[#e0e0e0]' : 'text-black'}>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                {/* Generate routes dynamically from config */}
                {routesConfig.map(route => (
                  <Route
                    key={route.key}
                    path={route.path}
                    element={<route.component onClose={() => setShowPricingModal(false)} form_id="pricing" />}
                  />
                ))}
                <Route path="*" element={<div className="text-center p-12"><h1 className="text-7xl font-bold text-[#999]">404</h1><p className="text-lg text-[#666]">Page not found</p></div>} />
              </Routes>
            </Suspense>

            {showPricingModal && <PricingModal onClose={() => setShowPricingModal(false)} />}

          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

function App() {
  return (
    <AntApp>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <StartupProvider>
              <AppLayout />
            </StartupProvider>

            <Tooltip
              id="global"
              style={{
                zIndex: 99999999,
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                color: 'white',
                borderRadius: '6px',
                padding: '6px 10px',
                fontSize: '12px',
                fontWeight: '400',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                maxWidth: '200px',
                wordWrap: 'break-word'
              }}
              className="!bg-main-dark dark:!bg-gray-700 !text-white !rounded-md"
            />


          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </AntApp>
  )
}

export default App
