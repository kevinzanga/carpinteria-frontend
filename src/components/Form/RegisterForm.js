import React from 'react';
import { Controller } from 'react-hook-form';
import { TextField, Button, CircularProgress, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';

const RegisterForm = ({ onSubmit, loading, errors, register, control }) => {
  return (
    <form onSubmit={onSubmit} style={{ width: '100%' }}>
      <TextField
        fullWidth
        label="Name"
        variant="outlined"
        margin="normal"
        {...register('name', { required: 'Name is required' })}
        error={!!errors.name}
        helperText={errors.name?.message}
      />

      <TextField
        fullWidth
        label="Email"
        type="email"
        variant="outlined"
        margin="normal"
        {...register('email', { 
          required: 'Email is required',
          pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: 'Invalid email address' }
        })}
        error={!!errors.email}
        helperText={errors.email?.message}
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        variant="outlined"
        margin="normal"
        {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Password must be at least 6 characters' } })}
        error={!!errors.password}
        helperText={errors.password?.message}
      />

      {/* Select para Role con Controller */}
      <FormControl fullWidth margin="normal" error={!!errors.role}>
        <InputLabel>Role</InputLabel>
        <Controller
          name="role"
          control={control}
          defaultValue=""
          rules={{ required: 'Role is required' }}
          render={({ field }) => (
            <Select {...field} label="Role">
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="encargado_ventas">Encargado de Ventas</MenuItem>
              <MenuItem value="carpintero">Carpintero</MenuItem>
            </Select>
          )}
        />
        {errors.role && <FormHelperText>{errors.role.message}</FormHelperText>}
      </FormControl>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        color="primary"
        sx={{ marginTop: 2, position: 'relative', padding: '10px', fontSize: '16px' }}
        disabled={loading}
      >
        {loading ? (
          <CircularProgress size={24} sx={{ position: 'absolute', left: '50%', top: '50%', marginLeft: '-12px', marginTop: '-12px' }} />
        ) : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;
