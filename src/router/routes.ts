import type { RouteRecordRaw } from 'vue-router';
import { PermissionType } from '../types';

const routes: RouteRecordRaw[] = [
  // Rota de Login (pública)
  {
    path: '/login',
    name: 'login',
    component: () => import('pages/LoginPage.vue'),
  },

  // Layout principal (requer autenticação)
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        redirect: '/login',
      },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('pages/DashboardPage.vue'),
      },
      // Rotas de Funcionários
      {
        path: 'employees',
        name: 'employees',
        component: () => import('pages/employees/EmployeeListPage.vue'),
        meta: { requiresPermission: PermissionType.VISUALIZAR_FUNCIONARIO },
      },
      {
        path: 'employees/new',
        name: 'employee-create',
        component: () => import('pages/employees/EmployeeFormPage.vue'),
        meta: { requiresPermission: PermissionType.CRIAR_FUNCIONARIO },
      },
      {
        path: 'employees/:id/edit',
        name: 'employee-edit',
        component: () => import('pages/employees/EmployeeFormPage.vue'),
        meta: { requiresPermission: PermissionType.EDITAR_FUNCIONARIO },
      },
      // Rotas de Usuários
      {
        path: 'users',
        name: 'users',
        component: () => import('pages/users/UserListPage.vue'),
        meta: { requiresPermission: PermissionType.VISUALIZAR_USUARIO },
      },
      {
        path: 'users/new',
        name: 'user-create',
        component: () => import('pages/users/UserFormPage.vue'),
        meta: { requiresPermission: PermissionType.CRIAR_USUARIO },
      },
      {
        path: 'users/:id/edit',
        name: 'user-edit',
        component: () => import('pages/users/UserFormPage.vue'),
        meta: { requiresPermission: PermissionType.EDITAR_USUARIO },
      },
    ],
  },

  // Página de acesso negado
  {
    path: '/unauthorized',
    name: 'unauthorized',
    component: () => import('pages/UnauthorizedPage.vue'),
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
