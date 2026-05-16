import { Slot } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PaperProvider } from 'react-native-paper';

// Inisiasi Tanstack Query
const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider>
        {/* Slot sangat penting: Ini tempat halaman dirender */}
        <Slot /> 
      </PaperProvider>
    </QueryClientProvider>
  );
}