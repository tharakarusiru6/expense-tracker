import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  AuthWrapper, AuthCard, AuthTitle, FormGroup,
  Label, Input, PrimaryButton, AlertBox, BackBtn,
} from '../components/SharedStyles';

const ForgotPasswordPage = () => {
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await forgotPassword(email);
      setSuccess(data.message || 'Reset link sent to your email.');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWrapper>
      <AuthCard>
        <AuthTitle>Reset Password</AuthTitle>

        {error && <AlertBox $type="error">{error}</AlertBox>}
        {success && <AlertBox $type="success">{success}</AlertBox>}

        {!success && (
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
            <PrimaryButton type="submit" disabled={loading} style={{ marginBottom: '1rem' }}>
              {loading ? 'Sending...' : 'Send Password Reset Link'}
            </PrimaryButton>
            <div style={{ textAlign: 'left' }}>
              <BackBtn onClick={() => navigate('/login')}>Back</BackBtn>
            </div>
          </form>
        )}
      </AuthCard>
    </AuthWrapper>
  );
};

export default ForgotPasswordPage;
