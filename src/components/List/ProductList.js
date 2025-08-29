import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Button } from '@mui/material';
import { addProduct, deleteProduct, updateProduct } from '../../services/productService';
import FormProduct from '../Form/ProductForm';

const ProductList = ({ products, onProductChange }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleOpenDialog = (product = null) => {
    setCurrentProduct(product);
    if (product) {
      setProductName(product.name);
      setProductDescription(product.description);
      setProductPrice(product.price);
    } else {
      setProductName('');
      setProductDescription('');
      setProductPrice('');
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSaveProduct = async () => {
    const product = {
      name: productName,
      description: productDescription,
      price: parseFloat(productPrice),
    };

    try {
      if (currentProduct) {
        await updateProduct(currentProduct.id, product);
        onProductChange('update', { ...currentProduct, ...product });
      } else {
        await addProduct(product);
        onProductChange('add', product);
      }
    } catch (error) {
      console.error('Error saving product:', error);
      alert(error.message);
    }

    handleCloseDialog();
  };

  const handleDeleteProduct = async (id) => {
    await deleteProduct(id);
    onProductChange('delete', id);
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
      <Button
        onClick={() => handleOpenDialog()}
        color="primary"
        variant="contained"
        sx={{ marginBottom: '20px' }}
      >
        + Add Product
      </Button>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Product Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Description</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Price</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.description}</TableCell>
                <TableCell>${product.price}</TableCell>
                <TableCell>
                  <Button onClick={() => handleOpenDialog(product)} color="primary">
                    Edit
                  </Button>
                  <Button onClick={() => handleDeleteProduct(product.id)} color="error">
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={products.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />

      <FormProduct
        openDialog={openDialog}
        onCloseDialog={handleCloseDialog}
        productName={productName}
        setProductName={setProductName}
        productDescription={productDescription}
        setProductDescription={setProductDescription}
        productPrice={productPrice}
        setProductPrice={setProductPrice}
        onSaveProduct={handleSaveProduct}
        currentProduct={currentProduct}
      />
    </div>
  );
};

export default ProductList;
