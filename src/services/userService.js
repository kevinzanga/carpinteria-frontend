// src/services/userService.js
import axios from 'axios';

const API_URL = 'http://localhost:3000/users';  // Ajusta la URL según sea necesario

export const fetchUsers = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }
    
    const response = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;  // Devuelve los usuarios
  } catch (error) {
    console.error('Error fetching users:', error);
    throw new Error(error.response ? error.response.data.message : 'Error fetching users');
  }
};
