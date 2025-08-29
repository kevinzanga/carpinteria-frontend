// src/components/UI/Topbar.js
import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Topbar = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Lógica para cerrar sesión, por ejemplo, borrar el token
    localStorage.removeItem('token');
    navigate('/login');  // Redirige al login
  };

  return (
    <AppBar position="fixed" sx={{ zIndex: 1201 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Welcome, {user.name}
        </Typography>
        <Button color="inherit" onClick={handleLogout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
