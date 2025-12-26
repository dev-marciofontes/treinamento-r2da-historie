import type { User, UserDTO, UserFilters, LoginCredentials, PermissionType } from '../types';
import { JsonStorageService } from './json-storage.service';
import { defaultUsers } from '../mocks/data';

/**
 * Serviço de gerenciamento de usuários
 */
class UserService {
  private storage: JsonStorageService<User>;

  constructor() {
    this.storage = new JsonStorageService<User>('srf_users');
    this.storage.seedData(defaultUsers);
  }

  /**
   * Autentica um usuário
   */
  async authenticate(credentials: LoginCredentials): Promise<User | null> {
    const users = this.storage.getAll();

    // Debug
    console.log('=== AUTHENTICATE DEBUG ===');
    console.log('Credenciais recebidas:', credentials);
    console.log('Total de usuários no storage:', users.length);
    users.forEach(u => {
      console.log(`User: ${u.username}, Password: ${u.password}, Active: ${u.isActive}`);
    });

    const user = users.find(
      (u) =>
        u.username === credentials.username && u.password === credentials.password && u.isActive,
    );

    console.log('Usuário encontrado:', user ? user.username : 'NENHUM');
    console.log('=== FIM DEBUG ===');

    if (!user) return null;

    // Remove a senha antes de retornar
    const { password: _password, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }

  /**
   * Obtém todos os usuários (sem senhas)
   */
  async getAll(filters?: UserFilters): Promise<User[]> {
    let users = this.storage.getAll();

    // Aplica filtros
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      users = users.filter(
        (u) =>
          u.username.toLowerCase().includes(search) ||
          u.email.toLowerCase().includes(search) ||
          u.fullName.toLowerCase().includes(search),
      );
    }

    if (filters?.isActive !== undefined) {
      users = users.filter((u) => u.isActive === filters.isActive);
    }

    if (filters?.permission) {
      users = users.filter((u) => u.permissions.includes(filters.permission!));
    }

    // Remove senhas
    return users.map(({ password: _password, ...user }) => user as User);
  }

  /**
   * Obtém um usuário por ID (sem senha)
   */
  async getById(id: string): Promise<User | undefined> {
    const user = this.storage.getById(id);
    if (!user) return undefined;

    const { password: _password, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }

  /**
   * Cria um novo usuário
   */
  async create(userDTO: UserDTO): Promise<User> {
    // Verifica se o username já existe
    const existingUser = this.storage.search((u) => u.username === userDTO.username);
    if (existingUser.length > 0) {
      throw new Error('Username já existe');
    }

    // Verifica se o email já existe
    const existingEmail = this.storage.search((u) => u.email === userDTO.email);
    if (existingEmail.length > 0) {
      throw new Error('Email já existe');
    }

    const now = new Date();
    const newUser: User = {
      id: `user-${Date.now()}`,
      username: userDTO.username,
      email: userDTO.email,
      password: userDTO.password || 'senha123', // Senha padrão
      fullName: userDTO.fullName,
      isActive: userDTO.isActive,
      permissions: userDTO.permissions,
      createdAt: now,
      updatedAt: now,
    };

    const created = this.storage.create(newUser);
    const { password: _password, ...userWithoutPassword } = created;
    return userWithoutPassword as User;
  }

  /**
   * Atualiza um usuário
   */
  async update(id: string, userDTO: Partial<UserDTO>): Promise<User | undefined> {
    const existing = this.storage.getById(id);
    if (!existing) return undefined;

    // Verifica username duplicado
    if (userDTO.username && userDTO.username !== existing.username) {
      const duplicateUsername = this.storage.search(
        (u) => u.username === userDTO.username && u.id !== id,
      );
      if (duplicateUsername.length > 0) {
        throw new Error('Username já existe');
      }
    }

    // Verifica email duplicado
    if (userDTO.email && userDTO.email !== existing.email) {
      const duplicateEmail = this.storage.search((u) => u.email === userDTO.email && u.id !== id);
      if (duplicateEmail.length > 0) {
        throw new Error('Email já existe');
      }
    }

    const updates: Partial<User> = {
      ...userDTO,
      updatedAt: new Date(),
    };

    const updated = this.storage.update(id, updates);
    if (!updated) return undefined;

    const { password: _password, ...userWithoutPassword } = updated;
    return userWithoutPassword as User;
  }

  /**
   * Deleta um usuário
   */
  async delete(id: string): Promise<boolean> {
    return this.storage.delete(id);
  }

  /**
   * Altera a senha de um usuário
   */
  async changePassword(id: string, oldPassword: string, newPassword: string): Promise<boolean> {
    const user = this.storage.getById(id);
    if (!user) return false;
    if (user.password !== oldPassword) return false;

    this.storage.update(id, { password: newPassword, updatedAt: new Date() });
    return true;
  }

  /**
   * Verifica se um usuário tem uma permissão específica
   */
  async hasPermission(userId: string, permission: string): Promise<boolean> {
    const user = this.storage.getById(userId);
    return user?.permissions.includes(permission as PermissionType) || false;
  }
}

// Singleton
export const userService = new UserService();
