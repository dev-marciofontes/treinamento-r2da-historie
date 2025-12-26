import type { User } from '../types';

/**
 * Utilitário de debug para autenticação
 * Cole este código no console do navegador para diagnosticar problemas de login
 */

export function debugAuth(): void {
  console.log('=== DEBUG DE AUTENTICAÇÃO ===');

  // 1. Verificar dados no localStorage
  const usersData = localStorage.getItem('srf_users');
  console.log('\n1. Dados no localStorage (srf_users):');
  if (usersData) {
    const users = JSON.parse(usersData) as User[];
    console.log('Total de usuários:', users.length);
    users.forEach((user: User) => {
      console.log(`  - ${user.username} / ${user.password} (ativo: ${user.isActive})`);
    });
  } else {
    console.log('  ❌ Nenhum dado encontrado!');
  }

  // 2. Tentar autenticação manual
  console.log('\n2. Teste de autenticação manual:');
  if (usersData) {
    const users = JSON.parse(usersData) as User[];
    const testCredentials = [
      { username: 'admin', password: 'admin123' },
      { username: 'gestor', password: 'gestor123' },
      { username: 'operador', password: 'operador123' },
    ];

    testCredentials.forEach(cred => {
      const found = users.find((u: User) =>
        u.username === cred.username &&
        u.password === cred.password &&
        u.isActive
      );
      console.log(`  ${cred.username}/${cred.password}: ${found ? '✅ OK' : '❌ FALHOU'}`);
      if (!found) {
        const userExists = users.find((u: User) => u.username === cred.username);
        if (userExists) {
          console.log(`    Senha no banco: "${userExists.password}" vs senha testada: "${cred.password}"`);
          console.log(`    Ativo: ${userExists.isActive}`);
        }
      }
    });
  }

  // 3. Verificar auth no localStorage
  console.log('\n3. Estado da autenticação:');
  const authUser = localStorage.getItem('auth_user');
  const authToken = localStorage.getItem('auth_token');
  console.log('  auth_user:', authUser ? JSON.parse(authUser) : 'null');
  console.log('  auth_token:', authToken);

  console.log('\n=== FIM DO DEBUG ===');
}

// Para usar no console do navegador:
// 1. Abra o console (F12)
// 2. Digite: debugAuth()
declare global {
  interface Window {
    debugAuth: typeof debugAuth;
  }
}

window.debugAuth = debugAuth;
