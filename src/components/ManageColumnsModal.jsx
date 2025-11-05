'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormGroup,
  FormControlLabel,
  Checkbox,
  TextField,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { toggleColumnVisibility, addColumn } from '@/store/tableSlice';

export default function ManageColumnsModal({ open, onClose }) {
  const dispatch = useDispatch();
  const columns = useSelector(state => state.table.columns);
  
  const [newColumnName, setNewColumnName] = useState('');
  const [newColumnType, setNewColumnType] = useState('text');

  const handleToggle = (columnId) => {
    dispatch(toggleColumnVisibility(columnId));
  };

  const handleAddColumn = () => {
    if (newColumnName.trim()) {
      const newColumn = {
        id: newColumnName.toLowerCase().replace(/\s+/g, '_'),
        label: newColumnName,
        visible: true,
        type: newColumnType,
      };
      dispatch(addColumn(newColumn));
      setNewColumnName('');
      setNewColumnType('text');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <FormGroup>
            {columns.map(column => (
              <FormControlLabel
                key={column.id}
                control={
                  <Checkbox
                    checked={column.visible}
                    onChange={() => handleToggle(column.id)}
                  />
                }
                label={column.label}
              />
            ))}
          </FormGroup>
        </Box>
        
        <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid #ddd' }}>
          <TextField
            fullWidth
            label="New Column Name"
            value={newColumnName}
            onChange={(e) => setNewColumnName(e.target.value)}
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Column Type</InputLabel>
            <Select
              value={newColumnType}
              onChange={(e) => setNewColumnType(e.target.value)}
              label="Column Type"
            >
              <MenuItem value="text">Text</MenuItem>
              <MenuItem value="number">Number</MenuItem>
            </Select>
          </FormControl>
          <Button 
            variant="outlined" 
            onClick={handleAddColumn}
            disabled={!newColumnName.trim()}
          >
            Add Column
          </Button>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}