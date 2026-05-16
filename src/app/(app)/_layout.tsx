import { Redirect, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { getToken } from '../../service/store/token';

export default function AppLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getToken();
      setIsAuthenticated(!!token);
    };
    checkAuth();
  }, []);

  // Mencegah blank screen saat sedang mengecek token di background
  if (isAuthenticated === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  // Lempar ke login jika tidak ada token
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  // Tampilkan halaman anak (index / detail) tanpa header bawaan Stack
  return <Stack screenOptions={{ headerShown: false }} />;
}