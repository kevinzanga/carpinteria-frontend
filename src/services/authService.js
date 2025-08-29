// src/services/authService.js
import axios from 'axios';

// Define la URL base para tu backend
const API_URL = 'http://localhost:3000/auth';  // Cambié el puerto a 3000 para el backend

// Función para hacer login
export const login = async (email, password) => {
  try {
    // Realiza la solicitud al backend
    const response = await axios.post(`${API_URL}/login`, { email, password });
    // Log en console del Token
    //console.log('Login successful:', response.data);  
    localStorage.setItem('token', response.data.access_token);  // Guardar el token en localStorage
    return response.data;
  } catch (error) {
    console.error('Login failed:', error);  // Verifica si hay algún error en la solicitud
    throw new Error('Invalid credentials');
  }
};

// Función para hacer registro
export const register = async (name, email, password, role) => {
  try {
    const response = await axios.post('http://localhost:3000/users', { 
      name, email, password, role 
    });
    return response.data;
  } catch (error) {
    console.error('Registration failed:', error.response?.data || error.message);
    throw new Error('Registration failed');
  }
};


// Función para obtener el perfil del usuario
export const getProfile = async () => {
  try {
    const token = localStorage.getItem('token');  // Obtener el token desde localStorage
    const response = await axios.get('http://localhost:3000/profile', {
      headers: { Authorization: `Bearer ${token}` }  // Enviar el token en la cabecera
    });
    return response.data;
  } catch (error) {
    throw new Error('Unable to fetch profile data');
  }
};
