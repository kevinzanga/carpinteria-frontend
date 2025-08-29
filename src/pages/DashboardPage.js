import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Button, IconButton, Container, Drawer, List, ListItem, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/ExitToApp';
import { FaHome, FaBox, FaHardHat, FaTag, FaUsers } from 'react-icons/fa';
import { jwtDecode } from 'jwt-decode';
import { fetchProducts } from '../services/productService';
import ProductList from '../components/List/ProductList';
import { fetchClients } from '../services/clientService';
import ClientList from '../components/List/ClientList';
import { fetchOrders } from '../services/orderService'; // Importamos el servicio de órdenes
import OrderList from '../components/List/OrderList'; // Importamos el componente de lista de órdenes
import { fetchUsers } from '../services/userService';  // Importar el servicio para obtener usuarios
import UserList from '../components/List/UserList';
import MetricsPage from '../pages/MetricsPage';

const DashboardPage = () => {
  const navigate = useNavigate();
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarState, setSidebarState] = useState({ open: false, collapsed: true });
  const [username, setUsername] = useState('');
  const [view, setView] = useState('metrics');
  const [products, setProducts] = useState([]);
  const [clients, setClients] = useState([]);
  const [orders, setOrders] = useState([]); // Estado para órdenes
  const [users, setUsers] = useState([]);  // Estado para usuarios
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      navigate('/login');
    } else {
      setIsAuthenticated(true);
      const decodedToken = jwtDecode(token);
      const storedUsername = decodedToken.username || 'User';
      setUsername(storedUsername);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/auth');
  };

  const toggleSidebar = () => {
    setSidebarState((prevState) => ({ ...prevState, open: !prevState.open }));
  };

  const userGreeting = useMemo(() => {
    return username ? `Bienvenido: ${username}` : 'User';
  }, [username]);

  const handleViewChange = (viewType) => {
    setView(viewType);
    setSidebarState((prevState) => ({ ...prevState, open: false }));

    if (viewType === 'products') {
      fetchProductsData();
    } else if (viewType === 'clients') {
      fetchClientsData();
    } else if (viewType === 'orders') {
      fetchOrdersData(); // Llamamos a la función para obtener las órdenes
    } else if (viewType === 'users') {
      fetchUsersData(); // Llamamos a la función para obtener las órdenes
    }
  };

  const fetchProductsData = async () => {
    setLoading(true);
    try {
      const productsData = await fetchProducts();
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchClientsData = async () => {
    setLoading(true);
    try {
      const clientsData = await fetchClients();
      setClients(clientsData);
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrdersData = async () => {
    setLoading(true);
    try {
      const ordersData = await fetchOrders();
      setOrders(ordersData); // Guardamos las órdenes en el estado
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsersData = async () => {
    setLoading(true);
    try {
      const usersData = await fetchUsers();  // Llamamos a la función para obtener los usuarios
      setUsers(usersData);  // Guardamos los usuarios en el estado
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };


  if (!isAuthenticated) {
    return <div>Loading...</div>;
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <Drawer
        anchor="left"
        open={sidebarState.open}
        onClose={toggleSidebar}
        sx={{
          width: sidebarState.collapsed ? 80 : 250,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: sidebarState.collapsed ? 80 : 250,
            backgroundColor: '#333',
            color: '#fff',
            transition: 'width 0.3s',
          },
        }}
      >
        <List>
          <ListItem button onClick={() => { handleViewChange('metrics'); }}>
            <ListItemText primary={sidebarState.collapsed ? <FaHome size={20} /> : 'Home'} />
          </ListItem>
          <ListItem button onClick={() => { handleViewChange('products'); }}>
            <ListItemText primary={sidebarState.collapsed ? <FaTag size={20} /> : 'Products'} />
          </ListItem>
          <ListItem button onClick={() => { handleViewChange('clients'); }}>
            <ListItemText primary={sidebarState.collapsed ? <FaUsers size={20} /> : 'Clients'} />
          </ListItem>
          <ListItem button onClick={() => { handleViewChange('orders'); }}>
            <ListItemText primary={sidebarState.collapsed ? <FaBox size={20} /> : 'Orders'} />
          </ListItem>
          <ListItem button onClick={() => { handleViewChange('users'); }}>
            <ListItemText primary={sidebarState.collapsed ? <FaHardHat size={20} /> : 'Users'} />
          </ListItem>

        </List>
      </Drawer>

      <Box sx={{ flexGrow: 1, bgcolor: '#f5f5f5', height: '100vh', transition: 'margin-left 0.3s', marginLeft: sidebarState.open ? (sidebarState.collapsed ? '80px' : '250px') : '0' }}>
        <AppBar position="sticky" sx={{ bgcolor: '#1976d2' }}>
          <Toolbar>
            <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }} onClick={toggleSidebar}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Carpinteria O.X.S.
            </Typography>
            <Typography variant="h6" sx={{ mr: 2 }}>
              {userGreeting}
            </Typography>
            <IconButton color="inherit" onClick={handleLogout}>
              <LogoutIcon />
            </IconButton>
            <Button color="inherit" onClick={handleLogout}>Logout</Button>
          </Toolbar>
        </AppBar>

        <Container sx={{ padding: '30px' }}>
          {view === 'products' && (
            <ProductList products={products} onProductChange={fetchProductsData} />
          )}

          {view === 'clients' && (
            <ClientList clients={clients} onClientChange={fetchClientsData} />
          )}

          {view === 'orders' && (
            <OrderList orders={orders} onOrderChange={fetchOrdersData} />
          )}

          {view === 'users' && (
            <UserList users={users} onUserChange={fetchUsersData} />
          )}
          {view === 'metrics' && (
  <MetricsPage
    productsCount={products.length}
    clientsCount={clients.length}
    usersCount={users.length}
  />
)}


        </Container>
      </Box>
    </Box>
  );
};

export default DashboardPage;
