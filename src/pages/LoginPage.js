// src/pages/LoginPage.js
import React, { useState } from 'react';
import { useForm } from 'react-hook-form'; // Usamos react-hook-form para manejar el formulario
import { login } from '../services/authService'; // Servicio para realizar el login
import { useNavigate } from 'react-router-dom'; // Para redirigir al perfil después de un login exitoso
import { Container, Box, Typography } from '@mui/material';
import LoginForm from '../components/Form/LoginForm'; // Importamos el formulario de login

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false); // Para manejar el estado de carga
  const navigate = useNavigate();

  // Función que se ejecuta cuando el formulario es enviado
  const onSubmit = async (data) => {
    setLoading(true); // Activamos la carga
    try {
      await login(data.email, data.password); // Llamamos al servicio de login
      navigate('/dashboard'); // Redirigimos al perfil después de un login exitoso
    } catch (error) {
      alert('Invalid credentials'); // Manejamos el error
    } finally {
      setLoading(false); // Desactivamos la carga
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
        <Typography variant="h5" sx={{ marginBottom: '20px', fontWeight: 'bold' }}>Login</Typography>

        {/* Llamamos al formulario y le pasamos las props necesarias */}
        <LoginForm onSubmit={handleSubmit(onSubmit)} loading={loading} errors={errors} register={register} />
      </Box>
    </Container>
  );
};

export default LoginPage;
