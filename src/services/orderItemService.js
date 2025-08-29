import axios from 'axios';

const API_URL = 'http://localhost:3000/order-items';  // URL de la API para order-items

// Listar items de una orden
export const fetchOrderItems = async (orderId) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`http://localhost:3000/order-items/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data; // Devuelve un array de items
  } catch (error) {
    console.error('Error fetching order items:', error);
    return [];
  }
};


// Agregar un item a la orden
export const addOrderItem = async (orderId, item) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }

    console.log('Sending item to backend:', item);

    const response = await axios.post(`${API_URL}/${orderId}`, item, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return response.data;
  } catch (error) {
    console.error('Error adding order item: ', error);
    throw new Error('Error adding order item');
  }
};



// Actualizar un item
export const updateOrderItem = async (itemId, updatedItem) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No token found');
    }

    const response = await axios.patch(`${API_URL}/${itemId}`, updatedItem, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return response.data; // Devuelve la respuesta de la API
  } catch (error) {
    console.error('Error updating order item:', error);
    throw new Error('Error updating order item');
  }
};
// Eliminar un item
export const deleteOrderItem = async (itemId) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No token found');
    }
    
    const response = await axios.delete(`http://localhost:3000/order-items/${itemId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    return response.data;  // Devuelve la respuesta de la API
  } catch (error) {
    console.error('Error deleting order item:', error);
    throw new Error('Error deleting order item');
  }
};



