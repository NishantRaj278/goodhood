import React, { useState } from "react";
import styled from "styled-components";
import { TextField } from "@components/base";

const AuthContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Title = styled.h2`
  margin: 0 0 10px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, sans-serif;
  color: ${({ theme }) => theme.text.primary};
  text-align: center;
  font-weight: 600;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Button = styled.button`
  padding: 12px 20px;
  font-size: 16px;
  font-weight: bold;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  border: none;
  border-radius: 6px;
  background-color: ${({ theme, disabled }) =>
    disabled ? theme.text.secondary : theme.accent.heavy};
  color: white;
  transition: background-color 0.2s;
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

  &:hover {
    background-color: ${({ theme, disabled }) =>
      disabled ? theme.text.secondary : theme.accent.light};
  }

  &:active {
    background-color: ${({ theme, disabled }) =>
      disabled ? theme.text.secondary : theme.accent.light};
  }
`;

const ErrorText = styled.div`
  font-size: 14px;
  color: #e74c3c;
  margin-top: -4px;
  margin-bottom: 4px;
`;

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const doPasswordsMatch = password === confirmPassword;
  const showErrorMessage = confirmPassword.length > 0 && !doPasswordsMatch;
  const isFormValid =
    email.length > 0 && password.length > 0 && doPasswordsMatch;

  return (
    <AuthContainer>
      <Title>Sign Up</Title>

      <TextField
        id="email"
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        id="password"
        type="password"
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <InputGroup>
        <TextField
          id="confirmPassword"
          type="password"
          label="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        {showErrorMessage && (
          <ErrorText>Passwords do not match. Try again.</ErrorText>
        )}
      </InputGroup>

      <Button disabled={!isFormValid}>Sign Up</Button>
    </AuthContainer>
  );
};

export default SignUp;
