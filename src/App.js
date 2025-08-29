import React from 'react';
import { BrowserRouter } from 'react-router-dom';  // Usamos BrowserRouter
import RoutesComponent from './routes/Routes';  // Importamos el archivo con las rutas


const App = () => {
  return (
    <BrowserRouter>
      <RoutesComponent />
    </BrowserRouter>
  );
};

export default App;
