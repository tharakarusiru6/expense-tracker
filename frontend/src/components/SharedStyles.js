import styled from 'styled-components';

// ─── Auth pages: white card centered on white/light bg ───────────────────────

export const AuthWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
`;

export const AuthCard = styled.div`
  background: #ffffff;
  border: 1px solid #dddddd;
  border-radius: 8px;
  padding: 40px 36px;
  width: 100%;
  max-width: 380px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

export const AuthTitle = styled.h2`
  font-size: 20px;
  font-weight: bold;
  color: #111111;
  margin-bottom: 24px;
  text-align: left;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 16px;
`;

export const Label = styled.label`
  font-size: 13px;
  color: #444444;
  font-weight: normal;
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cccccc;
  border-radius: 4px;
  font-size: 14px;
  color: #111111;
  background: #ffffff;
  transition: border-color 0.15s;

  &:focus {
    border-color: #3B5BDB;
    outline: none;
  }

  &::placeholder {
    color: #555555;
  }
`;

export const PrimaryButton = styled.button`
  width: 100%;
  padding: 10px;
  background: #3B5BDB;
  color: white;
  font-size: 14px;
  font-weight: 600;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  margin-top: 4px;
  transition: background 0.15s;

  &:hover {
    background: #2f4abf;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const LinkText = styled.span`
  color: #3B5BDB;
  font-size: 13px;
  cursor: pointer;
  text-align: center;
  display: block;
  margin-top: 12px;

  &:hover {
    text-decoration: underline;
  }
`;

export const AlertBox = styled.div`
  padding: 10px 14px;
  border-radius: 4px;
  font-size: 13px;
  margin-bottom: 14px;
  background: ${({ $type }) => $type === 'success' ? '#d4edda' : '#fde8e8'};
  color: ${({ $type }) => $type === 'success' ? '#155724' : '#c0392b'};
  border: 1px solid ${({ $type }) => $type === 'success' ? '#c3e6cb' : '#f5c6cb'};
`;

export const BackBtn = styled.button`
  background: none;
  border: none;
  color: #3B5BDB;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
  margin-bottom: 20px;
  display: inline-block;

  &:hover { text-decoration: underline; }
`;
