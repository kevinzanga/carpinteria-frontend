import React, { useState } from 'react';
import { TextField, Dialog, DialogActions, DialogContent, DialogTitle, Button, Snackbar } from '@mui/material';

const ClientForm = ({
  openDialog,
  onCloseDialog,
  clientName,
  setClientName,
  clientEmail,
  setClientEmail,
  clientPhone,
  setClientPhone,
  onSaveClient,
  currentClient,
}) => {
  const [error, setError] = useState(false);  // Para controlar los errores
  const [errorMessage, setErrorMessage] = useState('');  // Mensaje de error

  const handleSaveClient = () => {
    // Validación de campos
    if (!clientName || !clientEmail || !clientPhone) {
      setError(true);
      setErrorMessage('All fields are required');
      return;  // No continuar si hay campos vacíos
    }

    // Llamada para guardar el cliente
    onSaveClient();
    onCloseDialog();  // Cerrar el formulario después de guardar
  };

  return (
    <>
      <Dialog open={openDialog} onClose={onCloseDialog}>
        <DialogTitle>{currentClient ? 'Edit Client' : 'Add New Client'}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Client Name"
            fullWidth
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            error={error && !clientName}
            helperText={error && !clientName ? 'Client name is required' : ''}
          />
          <TextField
            margin="dense"
            label="Email"
            fullWidth
            value={clientEmail}
            onChange={(e) => setClientEmail(e.target.value)}
            error={error && !clientEmail}
            helperText={error && !clientEmail ? 'Email is required' : ''}
          />
          <TextField
            margin="dense"
            label="Phone"
            fullWidth
            value={clientPhone}
            onChange={(e) => setClientPhone(e.target.value)}
            error={error && !clientPhone}
            helperText={error && !clientPhone ? 'Phone number is required' : ''}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onCloseDialog} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleSaveClient} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar para mostrar los mensajes de error */}
      <Snackbar
        open={error}
        autoHideDuration={3000}
        onClose={() => setError(false)}
        message={errorMessage}
      />
    </>
  );
};

export default ClientForm;
