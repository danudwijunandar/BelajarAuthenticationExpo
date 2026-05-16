import React from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { ActivityIndicator, Text, Card, Appbar } from 'react-native-paper';
import { router } from 'expo-router';
import { useGetProducts } from '../../hooks/useProducts';
import { useAuth } from '../../hooks/useAuth';

export default function HomeScreen() {
  const { data, isLoading, isError, refetch, isFetching } = useGetProducts();
  const { logout } = useAuth();

  const renderItem = ({ item }: { item: any }) => (
    <Card style={styles.card} onPress={() => router.push(`/${item.id}`)}>
      <Card.Cover source={{ uri: item.thumbnail }} />
      <Card.Title title={item.title} subtitle={`$${item.price}`} />
    </Card>
  );

  return (
    <View style={styles.container}>
      <Appbar.Header elevated>
        <Appbar.Content title="Dashboard App" />
        <Appbar.Action icon="logout" onPress={logout} />
      </Appbar.Header>

      {isLoading ? (
        <View style={styles.center}><ActivityIndicator size="large" /></View>
      ) : isError ? (
        <View style={styles.center}><Text style={{ color: 'red' }}>Gagal memuat data.</Text></View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={isFetching && !isLoading} onRefresh={refetch} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 16 },
  card: { marginBottom: 16, backgroundColor: '#fff' },
});