import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { login, register as registerUser } from '../services/authService';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Tabs, Tab } from '@mui/material';
import LoginForm from '../components/Form/LoginForm';
import RegisterForm from '../components/Form/RegisterForm';

const AuthPage = () => {
  const [tabIndex, setTabIndex] = useState(0); // 0 = Login, 1 = Register
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Inicializamos useForm y obtenemos control
  const { register, handleSubmit, control, formState: { errors }, reset } = useForm();

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
    reset(); // Limpiar formulario al cambiar de tab
  };

  const handleLogin = async (data) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      navigate('/dashboard');
    } catch (error) {
      alert('Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (data) => {
    setLoading(true);
    try {
      await registerUser(data.name, data.email, data.password, data.role);
      alert('Registration successful! You can now log in.');
      setTabIndex(0);
      reset();
    } catch (error) {
      alert('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ marginTop: '50px' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '30px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0px 4px 12px rgba(0,0,0,0.1)' }}>
        <Typography variant="h5" sx={{ marginBottom: 2, fontWeight: 'bold' }}>
          {tabIndex === 0 ? 'Login' : 'Register'}
        </Typography>

        <Tabs value={tabIndex} onChange={handleTabChange} variant="fullWidth" sx={{ marginBottom: 2 }}>
          <Tab label="Login" />
          <Tab label="Register" />
        </Tabs>

        {tabIndex === 0 ? (
          <LoginForm onSubmit={handleSubmit(handleLogin)} loading={loading} errors={errors} register={register} />
        ) : (
          <RegisterForm onSubmit={handleSubmit(handleRegister)} loading={loading} errors={errors} register={register} control={control} />
        )}
      </Box>
    </Container>
  );
};

export default AuthPage;
