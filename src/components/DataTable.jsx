'use client';

import { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  TextField,
  Box,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { Edit, Delete, Save, Cancel } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSearchQuery,
  setSorting,
  setPage,
  setRowsPerPage,
  updateRow,
  deleteRow,
  setEditingRow,
  clearEditingRow,
  clearAllEditing,
} from '../store/tableSlice';

export default function DataTable() {
  const dispatch = useDispatch();
  const {
    data,
    columns,
    searchQuery,
    sortColumn,
    sortDirection,
    page,
    rowsPerPage,
    editingRows,
  } = useSelector(state => state.table);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState(null);

  const visibleColumns = columns.filter(col => col.visible);

  const filteredData = useMemo(() => {
    if (!searchQuery) return data;
    
    return data.filter(row => {
      return visibleColumns.some(col => {
        const value = row[col.id];
        return value && String(value).toLowerCase().includes(searchQuery.toLowerCase());
      });
    });
  }, [data, searchQuery, visibleColumns]);

  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;
    
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];
      
      if (aVal === bVal) return 0;
      
      const comparison = aVal < bVal ? -1 : 1;
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [filteredData, sortColumn, sortDirection]);

  const paginatedData = useMemo(() => {
    const start = page * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, page, rowsPerPage]);

  const handleSort = (columnId) => {
    dispatch(setSorting(columnId));
  };

  const handleEditClick = (row) => {
    dispatch(setEditingRow({ id: row.id, data: { ...row } }));
  };

  const handleCancelEdit = (rowId) => {
    dispatch(clearEditingRow(rowId));
  };

  const handleSaveEdit = (rowId) => {
    const editedData = editingRows[rowId];
    dispatch(updateRow(editedData));
    dispatch(clearEditingRow(rowId));
  };

  const handleFieldChange = (rowId, field, value) => {
    const currentEdit = editingRows[rowId];
    dispatch(setEditingRow({
      id: rowId,
      data: { ...currentEdit, [field]: value },
    }));
  };

  const handleDeleteClick = (row) => {
    setRowToDelete(row);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (rowToDelete) {
      dispatch(deleteRow(rowToDelete.id));
      setDeleteDialogOpen(false);
      setRowToDelete(null);
    }
  };

  const handleSaveAll = () => {
    Object.keys(editingRows).forEach(rowId => {
      dispatch(updateRow(editingRows[rowId]));
    });
    dispatch(clearAllEditing());
  };

  const handleCancelAll = () => {
    dispatch(clearAllEditing());
  };

  const hasEditing = Object.keys(editingRows).length > 0;

  return (
    <Box>
      <Box sx={{ mb: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          placeholder="Search all fields..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          size="small"
          sx={{ flexGrow: 1 }}
        />
        {hasEditing && (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<Save />}
              onClick={handleSaveAll}
            >
              Save All
            </Button>
            <Button
              variant="outlined"
              startIcon={<Cancel />}
              onClick={handleCancelAll}
            >
              Cancel All
            </Button>
          </Box>
        )}
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map(column => (
                <TableCell key={column.id}>
                  <TableSortLabel
                    active={sortColumn === column.id}
                    direction={sortColumn === column.id ? sortDirection : 'asc'}
                    onClick={() => handleSort(column.id)}
                  >
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map(row => {
              const isEditing = !!editingRows[row.id];
              const editData = editingRows[row.id] || row;

              return (
                <TableRow 
                  key={row.id}
                  sx={{ backgroundColor: isEditing ? 'action.hover' : 'inherit' }}
                >
                  {visibleColumns.map(column => (
                    <TableCell key={column.id}>
                      {isEditing ? (
                        <TextField
                          value={editData[column.id] || ''}
                          onChange={(e) => handleFieldChange(row.id, column.id, e.target.value)}
                          type={column.type === 'number' ? 'number' : 'text'}
                          size="small"
                          fullWidth
                        />
                      ) : (
                        row[column.id]
                      )}
                    </TableCell>
                  ))}
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      {isEditing ? (
                        <>
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => handleSaveEdit(row.id)}
                          >
                            <Save />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => handleCancelEdit(row.id)}
                          >
                            <Cancel />
                          </IconButton>
                        </>
                      ) : (
                        <>
                          <IconButton
                            size="small"
                            onClick={() => handleEditClick(row)}
                          >
                            <Edit />
                          </IconButton>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDeleteClick(row)}
                          >
                            <Delete />
                          </IconButton>
                        </>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={sortedData.length}
        page={page}
        onPageChange={(e, newPage) => dispatch(setPage(newPage))}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => dispatch(setRowsPerPage(parseInt(e.target.value, 10)))}
        rowsPerPageOptions={[5, 10, 25]}
      />

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this row?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}