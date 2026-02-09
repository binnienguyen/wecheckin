import React, { useState } from 'react';
import { Layout, Menu, theme, Dropdown, Space } from 'antd';
import type { MenuProps } from 'antd';
import { useTranslation } from 'react-i18next';
import {
    DashboardOutlined,
    BankOutlined,
    UserOutlined,
    WifiOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    AppstoreOutlined,
    IdcardOutlined,
    LockOutlined,
    LogoutOutlined,
} from '@ant-design/icons';
import { VietnamFlag, USAFlag } from './FlagIcons';

const { Header, Sider, Content } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

interface MainLayoutProps {
    children?: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    const { t, i18n } = useTranslation();
    const [collapsed, setCollapsed] = useState(false);
    const [selectedKey, setSelectedKey] = useState('dashboard');

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const menuItems: MenuItem[] = [
        {
            key: 'dashboard',
            icon: <DashboardOutlined />,
            label: t('sidebar.dashboard'),
        },
        {
            key: 'unit-management',
            icon: <BankOutlined />,
            label: t('sidebar.unitManagement'),
        },
        {
            key: 'user-management',
            icon: <UserOutlined />,
            label: t('sidebar.userManagement'),
        },
        {
            key: 'wifi-management',
            icon: <WifiOutlined />,
            label: t('sidebar.wifiManagement'),
        },
    ];

    const handleMenuClick: MenuProps['onClick'] = (e) => {
        setSelectedKey(e.key);
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                style={{
                    overflow: 'auto',
                    height: '100vh',
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    zIndex: 100,
                }}
            >
                <div
                    style={{
                        height: 40,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: collapsed ? 14 : 18,
                        fontWeight: 'bold',
                        background: 'rgba(255, 255, 255, 0.1)',
                    }}
                >
                    {collapsed ? <AppstoreOutlined style={{ fontSize: 24 }} /> : t('common.appName')}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 40px)' }}>
                    <Menu
                        theme="dark"
                        mode="inline"
                        selectedKeys={[selectedKey]}
                        onClick={handleMenuClick}
                        items={menuItems}
                        style={{ marginTop: 8, flex: 1 }}
                    />
                    {/* User Profile at bottom */}
                    <Dropdown
                        menu={{
                            items: [
                                {
                                    key: 'account',
                                    icon: <IdcardOutlined />,
                                    label: t('sidebar.accountInfo'),
                                },
                                {
                                    key: 'password',
                                    icon: <LockOutlined />,
                                    label: t('sidebar.changePassword'),
                                },
                                {
                                    type: 'divider',
                                },
                                {
                                    key: 'logout',
                                    icon: <LogoutOutlined />,
                                    label: t('sidebar.logout'),
                                    danger: true,
                                    onClick: () => {
                                        localStorage.removeItem('user');
                                        window.location.href = '/login';
                                    },
                                },
                            ],
                        }}
                        trigger={['click', 'hover']}
                        placement="topRight"
                    >
                        <div
                            style={{
                                padding: collapsed ? '12px 0' : '12px 16px',
                                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: collapsed ? 'center' : 'flex-start',
                                gap: 12,
                                cursor: 'pointer',
                            }}
                        >
                            <div
                                style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <UserOutlined style={{ color: '#fff', fontSize: 16 }} />
                            </div>
                            {!collapsed && (
                                <div style={{ color: '#fff', fontSize: 12, overflow: 'hidden' }}>
                                    <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {JSON.parse(localStorage.getItem('user') || '{}').email || 'User'}
                                    </div>
                                    {/* <div style={{ opacity: 0.7, fontSize: 11 }}>Click to view options</div> */}
                                </div>
                            )}
                        </div>
                    </Dropdown>
                </div>
            </Sider>
            <Layout style={{ marginLeft: collapsed ? 80 : 200, transition: 'all 0.2s' }}>
                <Header
                    style={{
                        height: 40,
                        lineHeight: '40px',
                        padding: '0 16px',
                        background: colorBgContainer,
                        display: 'flex',
                        alignItems: 'center',
                        position: 'sticky',
                        top: 0,
                        zIndex: 99,
                        boxShadow: '0 1px 4px rgba(0, 0, 0, 0.1)',
                    }}
                >
                    {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
                        style: { fontSize: 16, cursor: 'pointer' },
                        onClick: () => setCollapsed(!collapsed),
                    })}
                    <div style={{ marginLeft: 'auto' }}>
                        <Dropdown
                            menu={{
                                items: [
                                    {
                                        key: 'vi',
                                        label: (
                                            <Space>
                                                <VietnamFlag size={20} />
                                                Tiếng Việt
                                            </Space>
                                        ),
                                        onClick: () => i18n.changeLanguage('vi'),
                                    },
                                    {
                                        key: 'en',
                                        label: (
                                            <Space>
                                                <USAFlag size={20} />
                                                English
                                            </Space>
                                        ),
                                        onClick: () => i18n.changeLanguage('en'),
                                    },
                                ],
                            }}
                            trigger={['click']}
                        >
                            <Space style={{ cursor: 'pointer', padding: '0 8px' }}>
                                {i18n.language === 'vi' ? <VietnamFlag size={24} /> : <USAFlag size={24} />}
                            </Space>
                        </Dropdown>
                    </div>
                </Header>
                <Content
                    style={{
                        margin: '16px',
                        padding: 24,
                        minHeight: 280,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                    }}
                >
                    {children || (
                        <div style={{ textAlign: 'center', color: '#999' }}>
                            {t('common.selectMenu')}
                        </div>
                    )}
                </Content>
            </Layout>
        </Layout>
    );
};

export default MainLayout;
