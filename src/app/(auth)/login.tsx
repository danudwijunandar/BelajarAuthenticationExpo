import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormInputs } from '../../schema/authSchema';
import { useAuth } from '../../hooks/useAuth';

export default function LoginScreen() {
  const { login, isLoggingIn, loginError } = useAuth(); 
  
  // 1. Tambahkan Local State untuk mengatur visibilitas password
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  
  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: 'emilys', password: 'emilyspass' }
  });

  const onFormSubmit = (data: LoginFormInputs) => {
    login(data);
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineLarge" style={styles.title}>Welcome Back</Text>
      
      {/* Input Username (Tidak berubah) */}
      <Controller
        control={control}
        name="username"
        render={({ field: { onChange, value } }) => (
          <TextInput 
            label="Username" 
            value={value} 
            onChangeText={onChange} 
            error={!!errors.username} 
            mode="outlined" 
          />
        )}
      />
      {errors.username && <Text style={styles.error}>{errors.username.message}</Text>}

      {/* Input Password (Diperbarui dengan Icon) */}
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <TextInput 
            label="Password" 
            // 2. secureTextEntry sekarang dinamis. Jika visible, secure mati.
            secureTextEntry={!isPasswordVisible} 
            value={value} 
            onChangeText={onChange} 
            error={!!errors.password} 
            mode="outlined" 
            style={styles.input} 
            // 3. Tambahkan ikon mata di sisi kanan input
            right={
              <TextInput.Icon 
                icon={isPasswordVisible ? "eye-off" : "eye"} 
                onPress={() => setIsPasswordVisible(!isPasswordVisible)} 
              />
            }
          />
        )}
      />
      {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}

      <Button 
        mode="contained" 
        onPress={handleSubmit(onFormSubmit)} 
        loading={isLoggingIn} 
        style={styles.button}
      >
        Login
      </Button>
      
      {loginError && <Text style={styles.error}>Gagal Login. Cek koneksi / kredensial.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { marginBottom: 20, textAlign: 'center', fontWeight: 'bold' },
  input: { marginTop: 10 },
  button: { marginTop: 20, paddingVertical: 5 },
  error: { color: 'red', fontSize: 12, marginTop: 4 }
});