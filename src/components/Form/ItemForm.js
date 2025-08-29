import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, IconButton, Select, MenuItem, InputLabel, FormControl
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { fetchProducts } from '../../services/productService';
import { deleteOrderItem, updateOrderItem } from '../../services/orderItemService';

    const ItemForm = ({ open, onClose, onSave, order }) => {
    const [items, setItems] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
  if (!open) return;

  const loadProducts = async () => {
    const data = await fetchProducts();
    setProducts(data);
  };
  loadProducts();

  // Reinicializamos los items con los de la orden actual
  if (order?.items?.length) {
    setItems(order.items.map(item => ({
      id: item.id,
      product_id: item.idp,
      name: item.name,
      quantity: Number(item.quantity),
    })));
  } else {
    setItems([]); // Si no tiene items, inicializamos vacío
  }
}, [order, open]); // <--- NO poner items aquí



    const handleAddItem = () => {
  setItems(prev => [...prev, { product_id: '', name: '', quantity: 1 }]);
};


    const handleChange = async (index, field, value) => {
  const updated = [...items];
  const item = updated[index];

  if (field === 'quantity') {
    item.quantity = Number(value);

    // Actualizamos solo la cantidad si ya existe en backend
    if (item.id) {
      try {
        await updateOrderItem(item.id, {
          product_id: item.product_id,
          quantity: item.quantity,
        });
        console.log(`Item ${item.id} actualizado en backend`);
      } catch (error) {
        console.error('Error updating item quantity in backend:', error);
      }
    }

  } else if (field === 'product_id') {
    const prod = products.find(p => p.id === Number(value));
    item.product_id = Number(value);
    item.name = prod ? prod.name : '';

    // Si el item ya existía, elimínalo del backend y marca id como undefined
    if (item.id) {
      try {
        await deleteOrderItem(item.id);
        console.log(`Item ${item.id} eliminado del backend por cambio de producto`);
        item.id = undefined; // Se trata como nuevo al guardar
      } catch (error) {
        console.error('Error deleting item from backend:', error);
      }
    }
  }

  setItems(updated);
};



    const handleDelete = async (index) => {
  const itemToDelete = items[index];

  // Si el item ya existe en la DB, borrarlo primero
  if (itemToDelete.id) {
    try {
      await deleteOrderItem(itemToDelete.id);
    } catch (error) {
      console.error('Error deleting item from backend:', error);
      return; // salimos si falla la eliminación
    }
  }

  // Luego eliminarlo del estado
  setItems(prev => prev.filter((_, i) => i !== index));
};



  const handleSave = () => {
    const validItems = items.filter(item => item.product_id && item.quantity > 0);

    const formattedItems = validItems.map(item => ({
        id: item.id,                     // Para items existentes
        product_id: Number(item.product_id),
        quantity: Number(item.quantity)
    }));

    onSave(formattedItems, order?.id);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Items</DialogTitle>
      <DialogContent>
        {items.map((item, index) => (
          <div key={index} style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
            <FormControl fullWidth>
              <InputLabel>Product</InputLabel>
              <Select
                value={item.product_id || ''}
                onChange={(e) => handleChange(index, 'product_id', e.target.value)}
              >
                {products.map(p => (
                  <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Quantity"
              type="number"
              value={item.quantity || 1}
              onChange={(e) => handleChange(index, 'quantity', e.target.value)}
              sx={{ width: 120 }}
            />

            <IconButton onClick={() => handleDelete(index)} color="error">
              <DeleteIcon />
            </IconButton>
          </div>
        ))}

        <Button onClick={handleAddItem} variant="outlined" sx={{ mt: 1 }}>
          + Add Item
        </Button>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" color="primary">Save Items</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ItemForm;
