import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button, Card, Typography, Space, message } from 'antd';
import { ArrowRightOutlined, AppstoreOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { Title, Text } = Typography;

type UserRole = 'super_admin' | 'admin' | 'user' | null;

// Mock function to check email role - replace with real API call
const checkEmailRole = (email: string): UserRole => {
    if (email.includes('superadmin')) return 'super_admin';
    if (email.includes('admin')) return 'admin';
    if (email.includes('@')) return 'user';
    return null;
};

const LoginPage: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [userRole, setUserRole] = useState<UserRole>(null);
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const validateEmail = (value: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    };

    const handleCheckEmail = () => {
        if (!validateEmail(email)) {
            setEmailError(t('login.invalidEmail'));
            return;
        }
        setEmailError('');
        const role = checkEmailRole(email);
        if (role) {
            setUserRole(role);
            message.success(t('login.emailVerified'));
        } else {
            message.error(t('login.emailNotFound'));
        }
    };

    const handleSendOtp = () => {
        setLoading(true);
        // Mock sending OTP
        setTimeout(() => {
            setOtpSent(true);
            setLoading(false);
            message.success(t('login.otpSent'));
        }, 1000);
    };

    const handleLogin = () => {
        setLoading(true);
        // Mock login
        setTimeout(() => {
            setLoading(false);
            localStorage.setItem('user', JSON.stringify({ email, role: userRole }));
            message.success(t('login.loginSuccess'));
            navigate('/dashboard');
        }, 1000);
    };

    const isLoginDisabled = () => {
        if (userRole === 'super_admin' || userRole === 'admin') {
            return !password;
        }
        if (userRole === 'user') {
            return !otp || !otpSent;
        }
        return true;
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: 20,
            }}
        >
            <Card
                style={{
                    width: '100%',
                    maxWidth: 420,
                    borderRadius: 16,
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                }}
                bodyStyle={{ padding: 40 }}
            >
                {/* Logo and Title */}
                <div style={{ textAlign: 'center', marginBottom: 40 }}>
                    <div
                        style={{
                            width: 80,
                            height: 80,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            borderRadius: 20,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 20px',
                        }}
                    >
                        <AppstoreOutlined style={{ fontSize: 40, color: '#fff' }} />
                    </div>
                    <Title level={2} style={{ margin: 0, color: '#333' }}>
                        We-Checkin
                    </Title>
                    <Text type="secondary">{t('login.subtitle')}</Text>
                </div>

                {/* Email Input */}
                <div style={{ marginBottom: 24 }}>
                    <Text strong style={{ display: 'block', marginBottom: 8 }}>
                        {t('login.email')}
                    </Text>
                    <Space.Compact style={{ width: '100%' }}>
                        <Input
                            size="large"
                            placeholder={t('login.emailPlaceholder')}
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setEmailError('');
                                setUserRole(null);
                                setOtpSent(false);
                            }}
                            status={emailError ? 'error' : undefined}
                            disabled={userRole !== null}
                        />
                        <Button
                            size="large"
                            type="primary"
                            icon={<ArrowRightOutlined />}
                            onClick={handleCheckEmail}
                            disabled={!email || userRole !== null}
                            style={{
                                background: userRole ? '#52c41a' : undefined,
                                borderColor: userRole ? '#52c41a' : undefined,
                            }}
                        />
                    </Space.Compact>
                    {emailError && (
                        <Text type="danger" style={{ fontSize: 12 }}>
                            {emailError}
                        </Text>
                    )}
                </div>

                {/* Password Field for Admin */}
                {(userRole === 'super_admin' || userRole === 'admin') && (
                    <div style={{ marginBottom: 24 }}>
                        <Text strong style={{ display: 'block', marginBottom: 8 }}>
                            {t('login.password')}
                        </Text>
                        <Input.Password
                            size="large"
                            placeholder={t('login.passwordPlaceholder')}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                )}

                {/* OTP Field for User */}
                {userRole === 'user' && (
                    <div style={{ marginBottom: 24 }}>
                        <Text strong style={{ display: 'block', marginBottom: 8 }}>
                            {t('login.otp')}
                        </Text>
                        <Space.Compact style={{ width: '100%' }}>
                            <Input
                                size="large"
                                placeholder={t('login.otpPlaceholder')}
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength={6}
                                disabled={!otpSent}
                            />
                            <Button
                                size="large"
                                onClick={handleSendOtp}
                                loading={loading && !otpSent}
                                disabled={otpSent}
                            >
                                {otpSent ? t('login.otpSentBtn') : t('login.sendOtp')}
                            </Button>
                        </Space.Compact>
                    </div>
                )}

                {/* Login Button */}
                {userRole && (
                    <Button
                        type="primary"
                        size="large"
                        block
                        onClick={handleLogin}
                        loading={loading}
                        disabled={isLoginDisabled()}
                        style={{
                            height: 48,
                            borderRadius: 8,
                            fontSize: 16,
                            fontWeight: 600,
                            background: isLoginDisabled() ? undefined : '#1890ff',
                            borderColor: isLoginDisabled() ? undefined : '#1890ff',
                        }}
                    >
                        {t('login.loginBtn')}
                    </Button>
                )}

                {/* Reset Link */}
                {userRole && (
                    <div style={{ textAlign: 'center', marginTop: 16 }}>
                        <Button
                            type="link"
                            onClick={() => {
                                setUserRole(null);
                                setPassword('');
                                setOtp('');
                                setOtpSent(false);
                            }}
                        >
                            {t('login.changeEmail')}
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default LoginPage;
