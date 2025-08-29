import React from 'react';
import { TextField, Dialog, DialogActions, DialogContent, DialogTitle, Button, Snackbar } from '@mui/material';

const ProductForm = ({
  openDialog,
  onCloseDialog,
  productName,
  setProductName,
  productDescription,
  setProductDescription,
  productPrice,
  setProductPrice,
  onSaveProduct,
  currentProduct,
}) => {
  const [error, setError] = React.useState(false);  // Estado para controlar el error
  const [errorMessage, setErrorMessage] = React.useState('');  // Mensaje de error

  // Función que se llama cuando se hace clic en el botón de "Save"
  const handleSave = () => {
    if (!productName || !productDescription || !productPrice) {
      setError(true);
      setErrorMessage('All fields are required');
      return;  // Evita continuar si hay campos vacíos
    }

    // Si todo está correcto, guardar el producto
    onSaveProduct();
    onCloseDialog();
  };

  return (
    <>
      <Dialog open={openDialog} onClose={onCloseDialog}>
        <DialogTitle>{currentProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Product Name"
            fullWidth
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            error={error && !productName}  // Si hay error, marcamos el campo como error
            helperText={error && !productName ? 'Introducir campo Product Name' : ''}  // Mensaje de error
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            error={error && !productDescription}  // Si hay error, marcamos el campo como error
            helperText={error && !productDescription ? 'Introducir campo Description' : ''}  // Mensaje de error
          />
          <TextField
            margin="dense"
            label="Price"
            type="number"
            fullWidth
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
            error={error && !productPrice}  // Si hay error, marcamos el campo como error
            helperText={error && !productPrice ? 'Introducir campo Price' : ''}  // Mensaje de error
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onCloseDialog} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleSave} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar para mostrar mensajes de error */}
      <Snackbar
        open={error}
        autoHideDuration={3000}
        onClose={() => setError(false)}
        message={errorMessage}
      />
    </>
  );
};

export default ProductForm;
