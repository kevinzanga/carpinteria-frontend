import React, { useEffect, useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, MenuItem, Select, InputLabel, FormControl, Snackbar
} from '@mui/material';
import { fetchClients } from '../../services/clientService';
import { fetchUsers } from '../../services/userService';

const OrderForm = ({ openDialog, onCloseDialog, onSaveOrder, currentOrder }) => {
  const [detail, setDetail] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [client, setClient] = useState('');

  const [clients, setClients] = useState([]);
  const [carpenters, setCarpenters] = useState([]);

  const [error, setError] = useState(false);  // Para controlar los errores
  const [errorMessage, setErrorMessage] = useState('');  // Mensaje de error

  useEffect(() => {
    if (currentOrder) {
      setDetail(currentOrder.detail || '');
      setStartDate(currentOrder.start_date || '');
      setEndDate(currentOrder.end_date || '');
      setStatus(currentOrder.status || '');
      setAssignedTo(currentOrder.assigned_to?.id || '');
      setClient(currentOrder.client?.id || '');
    } else {
      resetFormFields();
    }

    // Cargar clientes y carpinteros
    const loadData = async () => {
      const clientData = await fetchClients();
      const carpenterData = await fetchUsers();
      setClients(clientData);
      setCarpenters(carpenterData);
    };

    loadData();
  }, [currentOrder]);

  // Función para resetear los campos del formulario
  const resetFormFields = () => {
    setDetail('');
    setStartDate('');
    setEndDate('');
    setStatus('');
    setAssignedTo('');
    setClient('');
  };

  const handleSubmit = async () => {
    if (!detail || !startDate || !endDate || !status || !assignedTo || !client) {
      setError(true);
      setErrorMessage('All fields are required');
      return;  // No permitir enviar si hay campos vacíos
    }

    const newOrder = {
      detail,
      start_date: startDate,
      end_date: endDate,
      status,
      assigned_to: parseInt(assignedTo),
      client: parseInt(client),
      items: [],
    };

    await onSaveOrder(newOrder); // Llamar al método de guardar
    onCloseDialog();
    resetFormFields(); // Limpiar los campos después de guardar
  };

  return (
    <Dialog open={openDialog} onClose={onCloseDialog}>
      <DialogTitle>{currentOrder ? 'Edit Order' : 'New Order'}</DialogTitle>
      <DialogContent>
        <TextField
          margin="dense"
          label="Detail"
          fullWidth
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          error={error && !detail}
          helperText={error && !detail ? 'Please enter the order detail' : ''}
        />

        <TextField
          margin="dense"
          label="Start Date"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          error={error && !startDate}
          helperText={error && !startDate ? 'Please select a start date' : ''}
        />

        <TextField
          margin="dense"
          label="End Date"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          error={error && !endDate}
          helperText={error && !endDate ? 'Please select an end date' : ''}
        />

        <FormControl fullWidth margin="dense">
          <InputLabel>Status</InputLabel>
          <Select
            value={status}
            label="Status"
            onChange={(e) => setStatus(e.target.value)}
            error={error && !status}
          >
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="in_progress">In Progress</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
          </Select>
          {error && !status && <div style={{ color: 'red' }}>Please select a status</div>}
        </FormControl>

        <FormControl fullWidth margin="dense">
          <InputLabel>Assigned To</InputLabel>
          <Select
            value={assignedTo}
            label="Assigned To"
            onChange={(e) => setAssignedTo(e.target.value)}
            error={error && !assignedTo}
          >
            {carpenters.map(carp => (
              <MenuItem key={carp.id} value={carp.id}>
                {carp.name}
              </MenuItem>
            ))}
          </Select>
          {error && !assignedTo && <div style={{ color: 'red' }}>Please assign a carpenter</div>}
        </FormControl>

        <FormControl fullWidth margin="dense">
          <InputLabel>Client</InputLabel>
          <Select
            value={client}
            label="Client"
            onChange={(e) => setClient(e.target.value)}
            error={error && !client}
          >
            {clients.map(c => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
              </MenuItem>
            ))}
          </Select>
          {error && !client && <div style={{ color: 'red' }}>Please select a client</div>}
        </FormControl>
      </DialogContent>

      <DialogActions>
        <Button onClick={onCloseDialog}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">Save</Button>
      </DialogActions>

      {/* Snackbar para mostrar mensajes de error */}
      <Snackbar
        open={error}
        autoHideDuration={3000}
        onClose={() => setError(false)}
        message={errorMessage}
      />
    </Dialog>
  );
};

export default OrderForm;
