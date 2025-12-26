import type { Employee, EmployeeDTO, EmployeeFilters } from '../types';
import { EmploymentStatus } from '../types';
import { JsonStorageService } from './json-storage.service';
import { defaultEmployees } from '../mocks/data';

/**
 * Serviço de gerenciamento de funcionários
 */
class EmployeeService {
  private storage: JsonStorageService<Employee>;

  constructor() {
    this.storage = new JsonStorageService<Employee>('srf_employees');
    this.storage.seedData(defaultEmployees);
  }

  /**
   * Obtém todos os funcionários
   */
  async getAll(filters?: EmployeeFilters): Promise<Employee[]> {
    let employees = this.storage.getAll();

    // Aplica filtros
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      employees = employees.filter(
        (e) =>
          e.firstName.toLowerCase().includes(search) ||
          e.lastName.toLowerCase().includes(search) ||
          e.email.toLowerCase().includes(search) ||
          e.position.toLowerCase().includes(search),
      );
    }

    if (filters?.department) {
      employees = employees.filter((e) => e.department === filters.department);
    }

    if (filters?.status) {
      employees = employees.filter((e) => e.status === filters.status);
    }

    if (filters?.position) {
      employees = employees.filter((e) => e.position === filters.position);
    }

    return employees;
  }

  /**
   * Obtém um funcionário por ID
   */
  async getById(id: string): Promise<Employee | undefined> {
    return this.storage.getById(id);
  }

  /**
   * Cria um novo funcionário
   */
  async create(employeeDTO: EmployeeDTO, createdBy: string): Promise<Employee> {
    // Verifica se o email já existe
    const existingEmail = this.storage.search((e) => e.email === employeeDTO.email);
    if (existingEmail.length > 0) {
      throw new Error('Email já cadastrado');
    }

    const now = new Date();
    const newEmployee: Employee = {
      id: `emp-${Date.now()}`,
      firstName: employeeDTO.firstName,
      lastName: employeeDTO.lastName,
      email: employeeDTO.email,
      phone: employeeDTO.phone,
      position: employeeDTO.position,
      department: employeeDTO.department,
      salary: employeeDTO.salary,
      hireDate: employeeDTO.hireDate,
      status: employeeDTO.status,
      createdBy,
      createdAt: now,
      updatedAt: now,
    };

    return this.storage.create(newEmployee);
  }

  /**
   * Atualiza um funcionário
   */
  async update(id: string, employeeDTO: Partial<EmployeeDTO>): Promise<Employee | undefined> {
    const existing = this.storage.getById(id);
    if (!existing) return undefined;

    // Verifica email duplicado
    if (employeeDTO.email && employeeDTO.email !== existing.email) {
      const duplicateEmail = this.storage.search(
        (e) => e.email === employeeDTO.email && e.id !== id,
      );
      if (duplicateEmail.length > 0) {
        throw new Error('Email já cadastrado');
      }
    }

    const updates: Partial<Employee> = {
      ...employeeDTO,
      updatedAt: new Date(),
    };

    return this.storage.update(id, updates);
  }

  /**
   * Deleta um funcionário
   */
  async delete(id: string): Promise<boolean> {
    return this.storage.delete(id);
  }

  /**
   * Deleta múltiplos funcionários
   */
  async deleteMany(ids: string[]): Promise<number> {
    return this.storage.deleteMany(ids);
  }

  /**
   * Obtém departamentos únicos
   */
  async getDepartments(): Promise<string[]> {
    const employees = this.storage.getAll();
    const departments = new Set(employees.map((e) => e.department));
    return Array.from(departments).sort();
  }

  /**
   * Obtém cargos únicos
   */
  async getPositions(): Promise<string[]> {
    const employees = this.storage.getAll();
    const positions = new Set(employees.map((e) => e.position));
    return Array.from(positions).sort();
  }

  /**
   * Estatísticas de funcionários
   */
  async getStats() {
    const employees = this.storage.getAll();

    return {
      total: employees.length,
      active: employees.filter((e) => e.status === EmploymentStatus.ACTIVE).length,
      inactive: employees.filter((e) => e.status === EmploymentStatus.INACTIVE).length,
      onLeave: employees.filter((e) => e.status === EmploymentStatus.ON_LEAVE).length,
      terminated: employees.filter((e) => e.status === EmploymentStatus.TERMINATED).length,
      departments: await this.getDepartments(),
      positions: await this.getPositions(),
    };
  }
}

// Singleton
export const employeeService = new EmployeeService();
