import axios from 'axios';

const API_URL = 'http://localhost:3000/products';  // Ruta de los productos en tu backend

// Obtener productos
export const fetchProducts = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }
    
    const response = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;  // Devuelve los productos
  } catch (error) {
    console.error('Error fetching products:', error);
    throw new Error(error.response ? error.response.data.message : 'Error fetching products');
  }
};

// Agregar un producto
export const addProduct = async (product) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }
    
    const response = await axios.post(API_URL, product, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;  // Producto agregado
  } catch (error) {
    console.error('Error adding product:', error);
    throw new Error(error.response ? error.response.data.message : 'Error adding product');
  }
};

// Eliminar un producto
export const deleteProduct = async (id) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }

    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;  // Producto eliminado
  } catch (error) {
    console.error('Error deleting product:', error);
    throw new Error(error.response ? error.response.data.message : 'Error deleting product');
  }
};

// Actualizar un producto
export const updateProduct = async (id, updatedProduct) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token not found');
    }

    const response = await axios.patch(`${API_URL}/${id}`, updatedProduct, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;  // Producto actualizado
  } catch (error) {
    console.error('Error updating product:', error);
    throw new Error(error.response ? error.response.data.message : 'Error updating product');
  }
};
