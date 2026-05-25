import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  AuthWrapper, AuthCard, AuthTitle, FormGroup,
  Label, Input, PrimaryButton, LinkText, AlertBox,
} from '../components/SharedStyles';

const LoginPage = () => {
  const { login, token } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (token) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWrapper>
      <AuthCard>
        <AuthTitle>Login</AuthTitle>

        {error && <AlertBox $type="error">{error}</AlertBox>}

        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormGroup>
          <FormGroup>
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormGroup>
          <PrimaryButton type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </PrimaryButton>
        </form>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
          <LinkText style={{ display: 'inline', marginTop: 0 }} onClick={() => navigate('/register')}>Create Account</LinkText>
          <LinkText style={{ display: 'inline', marginTop: 0 }} onClick={() => navigate('/forgot-password')}>Forgot password</LinkText>
        </div>
      </AuthCard>
    </AuthWrapper>
  );
};

export default LoginPage;
