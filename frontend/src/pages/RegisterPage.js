import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  AuthWrapper, AuthCard, AuthTitle, FormGroup,
  Label, Input, PrimaryButton, AlertBox, BackBtn,
} from '../components/SharedStyles';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      await register(email, password);
      setSuccess('Account created! Redirecting...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWrapper>
      <AuthCard>
        <AuthTitle>Register</AuthTitle>

        {error && <AlertBox $type="error">{error}</AlertBox>}
        {success && <AlertBox $type="success">{success}</AlertBox>}

        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </FormGroup>
          <FormGroup>
            <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </FormGroup>
          <PrimaryButton type="submit" disabled={loading} style={{ marginBottom: '1rem' }}>
            {loading ? 'Creating...' : 'Register'}
          </PrimaryButton>
          <div style={{ textAlign: 'left' }}>
            <BackBtn type="button" onClick={() => navigate('/login')}>Back</BackBtn>
          </div>
        </form>
      </AuthCard>
    </AuthWrapper>
  );
};

export default RegisterPage;
