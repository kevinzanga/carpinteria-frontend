import axios from 'axios';

const API_URL = 'http://localhost:3000/orders';

// Obtener las órdenes
export const fetchOrders = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }
    
    const response = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;  // Devuelve las órdenes
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw new Error(error.response ? error.response.data.message : 'Error fetching orders');
  }
};

// Agregar una nueva orden
export const addOrder = async (order) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }

    const response = await axios.post(API_URL, order, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;  // Devuelve la respuesta de la API
  } catch (error) {
    console.error('Error adding order:', error);
    throw new Error(error.response ? error.response.data.message : 'Error adding order');
  }
};

// Actualizar una orden
export const updateOrder = async (id, updatedOrder) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }

    const response = await axios.patch(`${API_URL}/${id}`, updatedOrder, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;  // Devuelve la respuesta de la API
  } catch (error) {
    console.error('Error updating order:', error);
    throw new Error(error.response ? error.response.data.message : 'Error updating order');
  }
};

// Eliminar una orden
export const deleteOrder = async (id) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }

    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;  // Devuelve la respuesta de la API
  } catch (error) {
    console.error('Error deleting order:', error);
    throw new Error(error.response ? error.response.data.message : 'Error deleting order');
  }
};
