import type { User, PermissionType } from '../types';

/**
 * Verifica se o usuário atual tem uma permissão específica
 */
export function hasPermission(permission: PermissionType): boolean {
    const authUser = localStorage.getItem('auth_user');
    if (!authUser) return false;

    const user: User = JSON.parse(authUser);
    return user.permissions?.includes(permission) ?? false;
}

/**
 * Verifica se o usuário tem qualquer uma das permissões fornecidas
 */
export function hasAnyPermission(permissions: PermissionType[]): boolean {
    return permissions.some(permission => hasPermission(permission));
}

/**
 * Verifica se o usuário tem todas as permissões fornecidas
 */
export function hasAllPermissions(permissions: PermissionType[]): boolean {
    return permissions.every(permission => hasPermission(permission));
}

/**
 * Retorna o usuário atual do localStorage
 */
export function getCurrentUser(): User | null {
    const authUser = localStorage.getItem('auth_user');
    return authUser ? JSON.parse(authUser) : null;
}

/**
 * Retorna todas as permissões do usuário atual
 */
export function getUserPermissions(): PermissionType[] {
    const user = getCurrentUser();
    return user?.permissions || [];
}
