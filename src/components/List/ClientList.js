import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Button } from '@mui/material';
import { addClient, deleteClient, updateClient } from '../../services/clientService';  // Importar las funciones del servicio
import FormClient from '../Form/ClientForm';  // Importar el formulario de cliente

const ClientList = ({ clients, onClientChange }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [currentClient, setCurrentClient] = useState(null);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleOpenDialog = (client = null) => {
    setCurrentClient(client);
    if (client) {
      setClientName(client.name);
      setClientEmail(client.email);
      setClientPhone(client.phone);
    } else {
      setClientName('');
      setClientEmail('');
      setClientPhone('');
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSaveClient = async () => {
    const client = {
      name: clientName,
      email: clientEmail,
      phone: clientPhone,
    };

    try {
      if (currentClient) {
        // Actualizar cliente
        await updateClient(currentClient.id, client);
        onClientChange('update', { ...currentClient, ...client });
      } else {
        // Agregar nuevo cliente
        await addClient(client);
        onClientChange('add', client);
      }
    } catch (error) {
      console.error('Error saving client:', error);
      alert(error.message);  // Muestra un mensaje de error al usuario
    }

    handleCloseDialog();
  };

  const handleDeleteClient = async (id) => {
    await deleteClient(id);
    onClientChange('delete', id);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <div>
      {/* Botón para Agregar Cliente */}
      <Button
        onClick={() => handleOpenDialog()}
        color="primary"
        variant="contained"
        sx={{ marginBottom: '20px' }}
      >
        + Add Client
      </Button>

      {/* Tabla de clientes */}
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Client Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Phone</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {clients.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((client) => (
              <TableRow key={client.id}>
                <TableCell>{client.name}</TableCell>
                <TableCell>{client.email}</TableCell>
                <TableCell>{client.phone}</TableCell>
                <TableCell>
                  <Button onClick={() => handleOpenDialog(client)} color="primary">
                    Edit
                  </Button>
                  <Button onClick={() => handleDeleteClient(client.id)} color="error">
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Paginación */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={clients.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />

      {/* Formulario de agregar/editar cliente */}
      <FormClient
        openDialog={openDialog}
        onCloseDialog={handleCloseDialog}
        clientName={clientName}
        setClientName={setClientName}
        clientEmail={clientEmail}
        setClientEmail={setClientEmail}
        clientPhone={clientPhone}
        setClientPhone={setClientPhone}
        onSaveClient={handleSaveClient}
        currentClient={currentClient}
      />
    </div>
  );
};

export default ClientList;
