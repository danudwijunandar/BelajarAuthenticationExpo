import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';
import axiosClient from '../service/api/axiosClient';
import { saveToken, deleteToken } from '../service/store/token';
import { LoginFormInputs } from '../schema/authSchema';

export const useAuth = () => {
  const loginMutation = useMutation({
    mutationFn: async (data: LoginFormInputs) => {
      const res = await axiosClient.post('/auth/login', data);
      return res.data;
    },
    onSuccess: async (data) => {
      await saveToken(data.accessToken);
      router.replace('/');
    },
  });

  const logout = async () => {
    await deleteToken();
    router.replace('/(auth)/login');
  };

  return {
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.isError,
    logout,
  };
};