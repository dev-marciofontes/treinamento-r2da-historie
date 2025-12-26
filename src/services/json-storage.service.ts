/**
 * Serviço genérico para persistência de dados em JSON no localStorage
 * Implementa padrão Repository com CRUD completo
 */

export class JsonStorageService<T extends { id: string }> {
  private storageKey: string;

  constructor(storageKey: string) {
    this.storageKey = storageKey;
  }

  /**
   * Obtém todos os registros
   */
  getAll(): T[] {
    const data = localStorage.getItem(this.storageKey);
    if (!data) return [];

    try {
      return JSON.parse(data, this.reviver);
    } catch (error) {
      console.error(`Erro ao ler dados de ${this.storageKey}:`, error);
      return [];
    }
  }

  /**
   * Obtém um registro por ID
   */
  getById(id: string): T | undefined {
    const items = this.getAll();
    return items.find((item) => item.id === id);
  }

  /**
   * Cria um novo registro
   */
  create(item: T): T {
    const items = this.getAll();
    const newItem = {
      ...item,
      id: item.id || this.generateId(),
    };
    items.push(newItem);
    this.saveAll(items);
    return newItem;
  }

  /**
   * Atualiza um registro existente
   */
  update(id: string, updates: Partial<T>): T | undefined {
    const items = this.getAll();
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) return undefined;

    const updatedItem = {
      ...items[index],
      ...updates,
      id, // Garante que o ID não seja alterado
    } as T;

    items[index] = updatedItem;
    this.saveAll(items);
    return updatedItem;
  }

  /**
   * Deleta um registro
   */
  delete(id: string): boolean {
    const items = this.getAll();
    const filteredItems = items.filter((item) => item.id !== id);

    if (filteredItems.length === items.length) return false;

    this.saveAll(filteredItems);
    return true;
  }

  /**
   * Deleta múltiplos registros
   */
  deleteMany(ids: string[]): number {
    const items = this.getAll();
    const idsSet = new Set(ids);
    const filteredItems = items.filter((item) => !idsSet.has(item.id));
    const deletedCount = items.length - filteredItems.length;

    if (deletedCount > 0) {
      this.saveAll(filteredItems);
    }

    return deletedCount;
  }

  /**
   * Busca com filtro customizado
   */
  search(predicate: (item: T) => boolean): T[] {
    return this.getAll().filter(predicate);
  }

  /**
   * Limpa todos os registros
   */
  clear(): void {
    localStorage.removeItem(this.storageKey);
  }

  /**
   * Inicializa com dados padrão se estiver vazio
   */
  seedData(defaultData: T[]): void {
    const existing = this.getAll();
    if (existing.length === 0) {
      this.saveAll(defaultData);
    }
  }

  /**
   * Salva todos os registros
   */
  private saveAll(items: T[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items, this.replacer));
    } catch (error) {
      console.error(`Erro ao salvar dados em ${this.storageKey}:`, error);
      throw new Error('Falha ao persistir dados');
    }
  }

  /**
   * Gera um ID único
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }

  /**
   * Replacer para JSON.stringify - converte Date para string
   */
  private replacer(_key: string, value: unknown): unknown {
    if (value instanceof Date) {
      return value.toISOString();
    }
    return value;
  }

  /**
   * Reviver para JSON.parse - converte string para Date
   */
  private reviver(_key: string, value: unknown): unknown {
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z$/.test(value)) {
      return new Date(value);
    }
    return value;
  }
}

/**
 * Factory para criar instâncias de JsonStorageService
 */
export function createJsonStorage<T extends { id: string }>(
  storageKey: string,
): JsonStorageService<T> {
  return new JsonStorageService<T>(storageKey);
}
