import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { LoginCredentials, PermissionType } from '../types';
import { type User } from '../types';
import { userService } from '../services/user.service';

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null);
  const token = ref<string | null>(null);

  // Getters
  const isAuthenticated = computed(() => !!user.value && !!token.value);
  const currentUser = computed(() => user.value);
  const userPermissions = computed(() => user.value?.permissions || []);

  // Actions
  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    try {
      const authenticatedUser = await userService.authenticate(credentials);

      if (!authenticatedUser) {
        throw new Error('Credenciais inválidas');
      }

      user.value = authenticatedUser;
      // Em produção, isso viria do backend
      token.value = `token-${authenticatedUser.id}-${Date.now()}`;

      // Persiste no localStorage
      localStorage.setItem('auth_user', JSON.stringify(authenticatedUser));
      localStorage.setItem('auth_token', token.value);

      return true;
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      return false;
    }
  };

  const logout = () => {
    user.value = null;
    token.value = null;
    localStorage.removeItem('auth_user');
    localStorage.removeItem('auth_token');
  };

  const checkAuth = async (): Promise<boolean> => {
    try {
      const storedUser = localStorage.getItem('auth_user');
      const storedToken = localStorage.getItem('auth_token');

      if (storedUser && storedToken) {
        user.value = JSON.parse(storedUser);
        token.value = storedToken;
        return true;
      }

      return false;
    } catch (error) {
      console.error('Erro ao verificar autenticação:', error);
      logout();
      return false;
    }
  };

  const hasPermission = (permission: PermissionType): boolean => {
    return userPermissions.value.includes(permission);
  };

  const hasAnyPermission = (permissions: PermissionType[]): boolean => {
    return permissions.some((permission) => hasPermission(permission));
  };

  const hasAllPermissions = (permissions: PermissionType[]): boolean => {
    return permissions.every((permission) => hasPermission(permission));
  };

  const updateUserData = async (userId: string) => {
    try {
      const updatedUser = await userService.getById(userId);
      if (updatedUser && user.value?.id === userId) {
        user.value = updatedUser;
        localStorage.setItem('auth_user', JSON.stringify(updatedUser));
      }
    } catch (error) {
      console.error('Erro ao atualizar dados do usuário:', error);
    }
  };

  return {
    // State
    user,
    token,
    // Getters
    isAuthenticated,
    currentUser,
    userPermissions,
    // Actions
    login,
    logout,
    checkAuth,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    updateUserData,
  };
});
