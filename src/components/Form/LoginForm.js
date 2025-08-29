// src/components/Form/LoginForm.js
import React from 'react';
import { TextField, Button, CircularProgress, Typography } from '@mui/material';

const LoginForm = ({ onSubmit, loading, errors, register }) => {
  return (
    <form onSubmit={onSubmit} style={{ width: '100%' }}>
      <TextField
        fullWidth
        label="Email"
        type="email"
        variant="outlined"
        margin="normal"
        {...register('email', {
          required: 'Email is required', // El email es obligatorio
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,  // Expresión regular para email
            message: 'Invalid email address', // Mensaje si el patrón no es válido
          },
        })}
        error={!!errors.email}  // Muestra error si el email es inválido
        helperText={errors.email?.message}  // Muestra el mensaje de error del email
        sx={{ marginBottom: '15px' }}
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        variant="outlined"
        margin="normal"
        {...register('password', {
          required: 'Password is required',
          minLength: { value: 6, message: 'Password must be at least 6 characters' },
        })}
        error={!!errors.password}  // Muestra error si la contraseña es inválida
        helperText={errors.password?.message}  // Muestra el mensaje de error de la contraseña
        sx={{ marginBottom: '20px' }}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        color="primary"
        sx={{
          padding: '10px',
          fontSize: '16px',
          '&:hover': { backgroundColor: '#303f9f' },
          position: 'relative',
        }}
        disabled={loading}
      >
        {loading ? <CircularProgress size={24} sx={{ position: 'absolute', left: '50%', top: '50%', marginLeft: '-12px', marginTop: '-12px' }} /> : 'Login'}
      </Button>

      <Typography variant="body2" sx={{ marginTop: '10px', textAlign: 'center' }}>
        <a href="/reset-password" style={{ textDecoration: 'none', color: '#1976d2' }}>Forgot Password?</a>
      </Typography>
    </form>
  );
};

export default LoginForm;
