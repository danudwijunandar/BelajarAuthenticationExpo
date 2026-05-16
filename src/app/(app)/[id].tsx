import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Keyboard, ScrollView } from 'react-native';
import { ActivityIndicator, Text, Button, TextInput, Snackbar, Appbar, Card } from 'react-native-paper';
import { useLocalSearchParams, router } from 'expo-router';
import { useGetProductDetail, useUpdateProduct } from '../../hooks/useProducts';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams(); 
  const productId = id as string;

  // Mengonsumsi Custom Hooks PRO Mode
  const { data, isLoading, isError } = useGetProductDetail(productId);
  const { mutate: updateProduct, isPending, isSuccess } = useUpdateProduct(productId);

  const [title, setTitle] = useState('');
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  // Sinkronisasi server state ke local UI state
  useEffect(() => {
    if (data) setTitle(data.title);
  }, [data]);

  return (
    <View style={styles.container}>
      {/* Struktur Navigasi Header */}
      <Appbar.Header elevated>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Edit Detail" />
      </Appbar.Header>

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#6200ee" />
        </View>
      ) : isError ? (
        <View style={styles.center}>
          <Text style={{ color: 'red' }}>Gagal memuat detail produk.</Text>
        </View>
      ) : (
        /* Menggunakan ScrollView agar layout adaptif saat form diisi */
        <ScrollView 
          contentContainerStyle={styles.scrollContent} 
          keyboardShouldPersistTaps="handled"
        >
          {/* Komponen Tampilan Gambar Versi Lebar (Hero Banner) */}
          {data && (
            <Card style={styles.cardImage}>
              <Card.Cover 
                source={{ uri: data.images?.[0] || data.thumbnail }} 
                style={styles.image}
              />
            </Card>
          )}

          {/* Area Konten Formulir */}
          <View style={styles.formContainer}>
            <TextInput 
              label="Nama Produk" 
              value={title} 
              onChangeText={setTitle} 
              mode="outlined"
              style={styles.input}
            />
            
            <Button 
              mode="contained" 
              loading={isPending}
              disabled={isPending}
              onPress={() => {
                // Skenario UX Enterprise: Turunkan keyboard seketika
                Keyboard.dismiss(); 
                
                // Eksekusi perubahan data ke cache lokal via mutation
                updateProduct(title, {
                  onSuccess: () => {
                    setSnackbarVisible(true);
                  }
                });
              }}
              style={styles.button}
            >
              Simpan Perubahan
            </Button>
          </View>
        </ScrollView>
      )}

      {/* Komponen Feedback Berhasil */}
      <Snackbar 
        visible={snackbarVisible} 
        onDismiss={() => setSnackbarVisible(false)} 
        duration={3000}
        style={styles.snackbar}
      >
        Sukses mengupdate produk!
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5' 
  },
  scrollContent: { 
    paddingBottom: 40 
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  cardImage: { 
    margin: 16, 
    borderRadius: 12, 
    overflow: 'hidden', 
    elevation: 3,
    backgroundColor: '#fff'
  },
  image: { 
    height: 220, // Mengatur batas tinggi gambar banner agar proporsional widescreen
    width: '100%' 
  },
  formContainer: { 
    paddingHorizontal: 16 
  },
  input: { 
    marginBottom: 20,
    backgroundColor: '#fff'
  },
  button: { 
    paddingVertical: 4 
  },
  snackbar: { 
    marginBottom: 16 
  }
});