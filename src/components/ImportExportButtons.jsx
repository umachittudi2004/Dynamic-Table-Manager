'use client';

import { useRef, useState } from 'react';
import { Button, Box, Alert, Snackbar } from '@mui/material';
import { Upload, Download } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { setData } from '@/store/tableSlice';
import { parseCSV, exportToCSV, generateId } from '@/utils/csvHelpers';

export default function ImportExportButtons() {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const { data, columns } = useSelector(state => state.table);
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    console.log('File selected:', file.name);

    try {
      const parsedData = await parseCSV(file);
      console.log('Parsed data:', parsedData);
      
      const dataWithIds = parsedData.map((row) => {
        const processedRow = { ...row };
        
        if (processedRow.age) {
          const ageNum = parseInt(processedRow.age, 10);
          processedRow.age = isNaN(ageNum) ? processedRow.age : ageNum;
        }
        
        return {
          id: generateId(),
          ...processedRow,
        };
      });
      
      console.log('Data with IDs:', dataWithIds);
      dispatch(setData(dataWithIds));
      setSuccess(`CSV imported successfully! ${dataWithIds.length} rows added.`);
    } catch (err) {
      console.error('Import error:', err);
      setError('Failed to parse CSV. Please check the file format.');
    }
    
    event.target.value = '';
  };

  const handleExport = () => {
    try {
      exportToCSV(data, columns);
      setSuccess('CSV exported successfully!');
    } catch (err) {
      console.error('Export error:', err);
      setError('Failed to export CSV.');
    }
  };

  return (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleImport}
        style={{ display: 'none' }}
      />
      <Button
        variant="outlined"
        startIcon={< Download/>}
        onClick={() => fileInputRef.current?.click()}
      >
        Import CSV
      </Button>
      <Button
        variant="outlined"
        startIcon={< Upload/>}
        onClick={handleExport}
        disabled={!data || data.length === 0}
      >
        Export CSV
      </Button>
      
      <Snackbar 
        open={!!error} 
        autoHideDuration={4000} 
        onClose={() => setError('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="error" onClose={() => setError('')}>
          {error}
        </Alert>
      </Snackbar>
      
      <Snackbar 
        open={!!success} 
        autoHideDuration={3000} 
        onClose={() => setSuccess('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSuccess('')}>
          {success}
        </Alert>
      </Snackbar>
    </Box>
  );
}