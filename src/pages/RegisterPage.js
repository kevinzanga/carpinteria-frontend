// src/pages/RegisterPage.js
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Container, Box, Typography } from '@mui/material';
import RegisterForm from '../components/Form/RegisterForm';
import { register as registerUser } from '../services/authService';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const { register, handleSubmit, control, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await registerUser(data.name, data.email, data.password, data.role);
      alert('User registered successfully!');
      navigate('/login'); // Redirige a login tras registro
    } catch (error) {
      alert(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ marginTop: '50px' }}>
      <Box sx={{
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        padding: '30px', 
        backgroundColor: '#fff', 
        borderRadius: '8px', 
        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
      }}>
        <Typography variant="h5" sx={{ marginBottom: '20px', fontWeight: 'bold' }}>Register</Typography>

        <RegisterForm
          onSubmit={handleSubmit(onSubmit)}
          loading={loading}
          errors={errors}
          register={register}
          control={control}   // <-- MUY IMPORTANTE para que Controller funcione
        />
      </Box>
    </Container>
  );
};

export default RegisterPage;
