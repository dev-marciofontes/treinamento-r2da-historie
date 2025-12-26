/**
 * Tipos de permissões disponíveis no sistema
 */
export enum PermissionType {
  CRIAR_USUARIO = 'CRIAR_USUARIO',
  EDITAR_USUARIO = 'EDITAR_USUARIO',
  DELETAR_USUARIO = 'DELETAR_USUARIO',
  VISUALIZAR_USUARIO = 'VISUALIZAR_USUARIO',
  CRIAR_FUNCIONARIO = 'CRIAR_FUNCIONARIO',
  EDITAR_FUNCIONARIO = 'EDITAR_FUNCIONARIO',
  DELETAR_FUNCIONARIO = 'DELETAR_FUNCIONARIO',
  VISUALIZAR_FUNCIONARIO = 'VISUALIZAR_FUNCIONARIO',
  GERENCIAR_PERMISSOES = 'GERENCIAR_PERMISSOES',
}

/**
 * Interface para Permissão
 */
export interface Permission {
  id: string;
  name: string;
  type: PermissionType;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface para Usuário
 */
export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  fullName: string;
  isActive: boolean;
  permissions: PermissionType[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * DTO para criação/atualização de usuário (sem campos sensíveis)
 */
export interface UserDTO {
  id?: string;
  username: string;
  email: string;
  fullName: string;
  isActive: boolean;
  permissions: PermissionType[];
  password?: string;
}

/**
 * Status de emprego
 */
export enum EmploymentStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ON_LEAVE = 'ON_LEAVE',
  TERMINATED = 'TERMINATED',
}

/**
 * Interface para Funcionário
 */
export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  salary: number;
  hireDate: Date;
  status: EmploymentStatus;
  createdBy: string; // User ID
  createdAt: Date;
  updatedAt: Date;
}

/**
 * DTO para criação/atualização de funcionário
 */
export interface EmployeeDTO {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  salary: number;
  hireDate: Date;
  status: EmploymentStatus;
}

/**
 * Filtros para listagem de funcionários
 */
export interface EmployeeFilters {
  search?: string;
  department?: string;
  status?: EmploymentStatus;
  position?: string;
}

/**
 * Filtros para listagem de usuários
 */
export interface UserFilters {
  search?: string;
  isActive?: boolean;
  permission?: PermissionType;
}

/**
 * Interface para resposta paginada genérica
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Interface para estado de autenticação
 */
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

/**
 * Interface para credenciais de login
 */
export interface LoginCredentials {
  username: string;
  password: string;
}
