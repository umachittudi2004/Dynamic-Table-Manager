export const metadata = {
  title: 'Data Table Manager',
  description: 'Dynamic data table with sorting, filtering, and export',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}