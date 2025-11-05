'use client';

import { useState } from 'react';
import { Provider } from 'react-redux';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Container, Box, Typography, Button } from '@mui/material';
import { ViewColumn } from '@mui/icons-material';
import { store } from '@/store/store';
import { lightTheme, darkTheme } from '@/utils/theme';
import DataTable from '@/components/DataTable';
import ManageColumnsModal from '@/components/ManageColumnsModal';
import ImportExportButtons from '@/components/ImportExportButtons';
import ThemeToggle from '@/components/ThemeToggle';

function AppContent() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" component="h1">
            Data Table Manager
          </Typography>
          <ThemeToggle isDark={isDarkMode} onToggle={() => setIsDarkMode(!isDarkMode)} />
        </Box>

        <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            startIcon={<ViewColumn />}
            onClick={() => setModalOpen(true)}
          >
            Manage Columns
          </Button>
          <ImportExportButtons />
        </Box>

        <DataTable />

        <ManageColumnsModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </Container>
    </ThemeProvider>
  );
}

export default function Home() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}