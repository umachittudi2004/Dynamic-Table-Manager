import Papa from 'papaparse';

let idCounter = 1000;

export const parseCSV = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          console.error('CSV parsing errors:', results.errors);
          reject(results.errors);
        } else {
          console.log('CSV parsed successfully:', results.data);
          resolve(results.data);
        }
      },
      error: (error) => {
        console.error('CSV parsing error:', error);
        reject([error]);
      },
    });
  });
};

export const exportToCSV = (data, columns, filename = 'table-export.csv') => {
  const visibleColumns = columns.filter(col => col.visible);
  
  const headers = visibleColumns.map(col => col.label).join(',');
  
  const rows = data.map(row => {
    return visibleColumns.map(col => {
      const value = row[col.id] || '';
      const stringValue = String(value);
      if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
        return `"${stringValue.replace(/"/g, '""')}"`;
      }
      return stringValue;
    }).join(',');
  });
  
  const csv = [headers, ...rows].join('\n');
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const generateId = () => {
  return ++idCounter;
};