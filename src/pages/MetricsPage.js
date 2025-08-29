// pages/MetricsPage.js
import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import PeopleIcon from '@mui/icons-material/People';
import axios from 'axios';

const API_PRODUCTS = 'http://localhost:3000/products';
const API_CLIENTS = 'http://localhost:3000/clients';
const API_ORDERS = 'http://localhost:3000/orders';

const MetricsPage = () => {
  const [productsCount, setProductsCount] = useState(0);
  const [clientsCount, setClientsCount] = useState(0);
  const [orders, setOrders] = useState([]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const headers = { Authorization: `Bearer ${token}` };

      const [productsRes, clientsRes, ordersRes] = await Promise.all([
        axios.get(API_PRODUCTS, { headers }),
        axios.get(API_CLIENTS, { headers }),
        axios.get(API_ORDERS, { headers }),
      ]);

      setProductsCount(productsRes.data.length);
      setClientsCount(clientsRes.data.length);
      setOrders(ordersRes.data);
    } catch (error) {
      console.error('Error fetching metrics:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const ordersData = ['pending', 'in_progress', 'completed'].map((status) => ({
    status,
    count: orders.filter((o) => o.status === status).length,
  }));

  const statusColors = {
    pending: '#FFA500',       // naranja
    in_progress: '#1976d2',   // azul
    completed: '#4CAF50',     // verde
  };

  return (
    <Box sx={{ mt: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom textAlign="center">
        Welcome to Carpinteria O.X.S.
      </Typography>
      <Typography variant="body1" textAlign="center" sx={{ mb: 4 }}>
        Quick overview of your main metrics.
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {/* Products Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#e3f2fd', borderRadius: 3, boxShadow: 3 }}>
            <Inventory2Icon sx={{ fontSize: 50, color: '#1976d2' }} />
            <Typography variant="h6" sx={{ mt: 1 }}>
              Products
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mt: 1 }}>
              {productsCount}
            </Typography>
          </Paper>
        </Grid>

        {/* Clients Card */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#f3e5f5', borderRadius: 3, boxShadow: 3 }}>
            <PeopleIcon sx={{ fontSize: 50, color: '#9c27b0' }} />
            <Typography variant="h6" sx={{ mt: 1 }}>
              Clients
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mt: 1 }}>
              {clientsCount}
            </Typography>
          </Paper>
        </Grid>

        {/* Orders Status Chart */}
        <Grid item xs={12} md={12}>
          <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
            <Typography variant="h6" textAlign="center" gutterBottom>
              Orders Status
            </Typography>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={ordersData}
                layout="vertical"
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="status" />
                <Tooltip />
                <Bar dataKey="count" radius={[10, 10, 10, 10]}>
                  {ordersData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={statusColors[entry.status]} />
                  ))}
                  <LabelList dataKey="count" position="right" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MetricsPage;
