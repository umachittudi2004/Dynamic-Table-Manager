import { createSlice } from '@reduxjs/toolkit';

const defaultColumns = [
  { id: 'name', label: 'Name', visible: true, type: 'text' },
  { id: 'email', label: 'Email', visible: true, type: 'text' },
  { id: 'age', label: 'Age', visible: true, type: 'number' },
  { id: 'role', label: 'Role', visible: true, type: 'text' },
];

const defaultData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 28, role: 'Developer' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 34, role: 'Designer' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 45, role: 'Manager' },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', age: 29, role: 'Developer' },
  { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', age: 52, role: 'Director' },
  { id: 6, name: 'Diana Prince', email: 'diana@example.com', age: 31, role: 'Developer' },
  { id: 7, name: 'Ethan Hunt', email: 'ethan@example.com', age: 38, role: 'Manager' },
  { id: 8, name: 'Fiona Green', email: 'fiona@example.com', age: 27, role: 'Designer' },
  { id: 9, name: 'George Wilson', email: 'george@example.com', age: 41, role: 'Developer' },
  { id: 10, name: 'Hannah Lee', email: 'hannah@example.com', age: 33, role: 'Designer' },
];

const tableSlice = createSlice({
  name: 'table',
  initialState: {
    data: defaultData,
    columns: defaultColumns,
    searchQuery: '',
    sortColumn: null,
    sortDirection: 'asc',
    page: 0,
    rowsPerPage: 10,
    editingRows: {},
    nextId: 11,
    isHydrated: false,
  },
  reducers: {
    hydrateFromStorage: (state) => {
      if (typeof window !== 'undefined' && !state.isHydrated) {
        const savedData = localStorage.getItem('tableData');
        const savedColumns = localStorage.getItem('tableColumns');
        
        if (savedData) {
          try {
            state.data = JSON.parse(savedData);
          } catch (e) {
            console.error('Failed to parse saved data:', e);
          }
        }
        
        if (savedColumns) {
          try {
            state.columns = JSON.parse(savedColumns);
          } catch (e) {
            console.error('Failed to parse saved columns:', e);
          }
        }
        
        state.isHydrated = true;
      }
    },
    setData: (state, action) => {
      state.data = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableData', JSON.stringify(action.payload));
      }
    },
    addRow: (state, action) => {
      const newRow = { ...action.payload, id: state.nextId };
      state.data.push(newRow);
      state.nextId += 1;
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableData', JSON.stringify(state.data));
      }
    },
    updateRow: (state, action) => {
      const index = state.data.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = action.payload;
        if (typeof window !== 'undefined') {
          localStorage.setItem('tableData', JSON.stringify(state.data));
        }
      }
    },
    deleteRow: (state, action) => {
      state.data = state.data.filter(row => row.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableData', JSON.stringify(state.data));
      }
    },
    setColumns: (state, action) => {
      state.columns = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableColumns', JSON.stringify(action.payload));
      }
    },
    toggleColumnVisibility: (state, action) => {
      const column = state.columns.find(col => col.id === action.payload);
      if (column) {
        column.visible = !column.visible;
        if (typeof window !== 'undefined') {
          localStorage.setItem('tableColumns', JSON.stringify(state.columns));
        }
      }
    },
    addColumn: (state, action) => {
      state.columns.push(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableColumns', JSON.stringify(state.columns));
      }
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.page = 0;
    },
    setSorting: (state, action) => {
      if (state.sortColumn === action.payload) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortColumn = action.payload;
        state.sortDirection = 'asc';
      }
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setRowsPerPage: (state, action) => {
      state.rowsPerPage = action.payload;
      state.page = 0;
    },
    setEditingRow: (state, action) => {
      state.editingRows[action.payload.id] = action.payload.data;
    },
    clearEditingRow: (state, action) => {
      delete state.editingRows[action.payload];
    },
    clearAllEditing: (state) => {
      state.editingRows = {};
    },
  },
});

export const {
  hydrateFromStorage,
  setData,
  addRow,
  updateRow,
  deleteRow,
  setColumns,
  toggleColumnVisibility,
  addColumn,
  setSearchQuery,
  setSorting,
  setPage,
  setRowsPerPage,
  setEditingRow,
  clearEditingRow,
  clearAllEditing,
} = tableSlice.actions;

export default tableSlice.reducer;