import axios from 'axios';

const API_URL = 'http://localhost:3000/clients';  // Ruta de los clientes en tu backend

// Función para obtener los clientes
export const fetchClients = async () => {
  try {
    const response = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    return response.data;  // Devuelve la lista de clientes
  } catch (error) {
    console.error('Error fetching clients:', error);
    throw new Error('Error fetching clients');
  }
};

// Función para agregar un cliente
export const addClient = async (client) => {
  try {
    const response = await axios.post(API_URL, client, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    return response.data;  // Cliente agregado
  } catch (error) {
    console.error('Error adding client:', error);
    throw new Error('Error adding client');
  }
};

// Función para eliminar un cliente
export const deleteClient = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    return response.data;  // Cliente eliminado
  } catch (error) {
    console.error('Error deleting client:', error);
    throw new Error('Error deleting client');
  }
};

// Función para actualizar un cliente
export const updateClient = async (id, updatedClient) => {
  try {
    const response = await axios.patch(`${API_URL}/${id}`, updatedClient, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    return response.data;  // Cliente actualizado
  } catch (error) {
    console.error('Error updating client:', error);
    throw new Error('Error updating client');
  }
};
