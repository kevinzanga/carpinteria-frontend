import React, { useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TablePagination, Button, Stack, Chip, IconButton
} from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import OrderForm from '../Form/OrderForm';
import ItemForm from '../Form/ItemForm';
import { addOrder, updateOrder, deleteOrder } from '../../services/orderService';
import { addOrderItem, updateOrderItem, deleteOrderItem } from '../../services/orderItemService';

const OrderList = ({ orders, onOrderChange }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [openOrderDialog, setOpenOrderDialog] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);

  const [openItemDialog, setOpenItemDialog] = useState(false);
  const [currentOrderForItems, setCurrentOrderForItems] = useState(null);

  // Paginación
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Orden
  const handleOpenOrderDialog = (order = null) => {
    setCurrentOrder(order);
    setOpenOrderDialog(true);
  };
  const handleCloseOrderDialog = () => {
    setOpenOrderDialog(false);
    setCurrentOrder(null);
  };
  const handleSaveOrder = async (newOrder) => {
    try {
      if (currentOrder) await updateOrder(currentOrder.id, newOrder);
      else await addOrder(newOrder);
      onOrderChange();
    } catch (error) {
      console.error('Error saving order:', error);
    } finally {
      handleCloseOrderDialog();
    }
  };
  const handleDeleteOrder = async (id) => {
    try {
      await deleteOrder(id);
      onOrderChange();
    } catch (error) {
      console.error('Error deleting order:', error);
    }
  };

  // Items
  const handleManageItems = (order) => {
    if (!order?.id) {
      console.error('No se puede agregar items: la orden aún no tiene ID');
      return;
    }
    setCurrentOrderForItems(order); // <- aquí guardamos la orden
    setOpenItemDialog(true);
  };


  const handleSaveItems = async (items, orderId) => {
  try {
    for (const item of items) {
      const payload = {
        product_id: Number(item.product_id),
        quantity: Number(item.quantity),
      };

      if (item.id) {
        await updateOrderItem(item.id, payload);
      } else {
        await addOrderItem(orderId, payload);
      }
    }

    onOrderChange();
  } catch (error) {
    console.error('Error saving order items:', error);
  }
};


  return (
    <div>
      <Button
        onClick={() => handleOpenOrderDialog()}
        variant="contained"
        color="primary"
        sx={{ mb: 2 }}
      >
        + Add Order
      </Button>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Order ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Client</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Assigned To</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Detail</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Total</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Start Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>End Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Items</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.client?.name}</TableCell>
                  <TableCell>{order.assigned_to?.name}</TableCell>
                  <TableCell>{order.detail}</TableCell>
                  <TableCell>{order.total}</TableCell>
                  <TableCell>{order.status}</TableCell>
                  <TableCell>{order.start_date}</TableCell>
                  <TableCell>{order.end_date}</TableCell>
                  <TableCell>
                    {order.items?.length > 0 ? (
                      <Stack direction="column" spacing={1}>
                        {order.items.map((item) => (
                          <Stack key={item.id} direction="row" spacing={1} alignItems="center">
                            <span>{item.name} ({item.quantity})</span>
                            {/* <IconButton size="small" color="primary">
                              <EditIcon />
                            </IconButton>
                            <IconButton size="small" color="error">
                              <DeleteIcon />
                            </IconButton> */}
                          </Stack>
                        ))}
                      </Stack>
                    ) : (
                      <em>No items<br /></em>
                    )}

                  <Button
                    size="small"
                    variant="outlined"
                    sx={{ mt: 1 }}
                    onClick={() => handleManageItems(order)}
                    startIcon={<SettingsIcon />}
                  >
                  </Button>

                  </TableCell>

                  <TableCell>
                    <Button onClick={() => handleOpenOrderDialog(order)} color="primary">Edit</Button>
                    <Button onClick={() => handleDeleteOrder(order.id)} color="error">Delete</Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={orders.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />

      {/* Modales */}
      <OrderForm
        openDialog={openOrderDialog}
        onCloseDialog={handleCloseOrderDialog}
        onSaveOrder={handleSaveOrder}
        currentOrder={currentOrder}
      />

      <ItemForm
        open={openItemDialog}
        onClose={() => setOpenItemDialog(false)}
        onSave={handleSaveItems}
        order={currentOrderForItems}
      />

    </div>
  );
};

export default OrderList;
