# SRF - Sistema de Registro de Funcionário

## 🎯 O que é este projeto?

Este é um sistema completo de cadastro de funcionários e usuários. Foi feito para você aprender como criar aplicações profissionais usando Vue 3, TypeScript, Quasar e Histoire.

O sistema tem:
- Tela de login com usuários diferentes
- Cadastro de funcionários
- Cadastro de usuários
- Sistema de permissões (cada usuário pode fazer coisas diferentes)
- Todos os componentes documentados com Histoire

## 📚 Como Instalar e Rodar

### Passo 1: Verificar se você tem o Node.js instalado

Abra o terminal (PowerShell) e digite:

```bash
node --version
```

Se aparecer um número tipo `v20.x.x`, está tudo certo! Se der erro, você precisa instalar o Node.js primeiro (baixe em https://nodejs.org).

### Passo 2: Entrar na pasta do projeto

```bash
cd F:\R2DA\Treinamento\Historie\employee-system
```

### Passo 3: Instalar as dependências

**Atenção:** Você só precisa fazer isso UMA VEZ (ou quando alguém adicionar novas bibliotecas).

```bash
npm install
```

Vai demorar uns minutos. Ele está baixando todas as bibliotecas que o projeto usa.

### Passo 4: Rodar o projeto

```bash
npm run dev
```

Pronto! O sistema vai abrir automaticamente no navegador em: **http://localhost:9000**

### Para parar o servidor

Pressione `Ctrl + C` no terminal.

## 🔐 Como Fazer Login

Existem 3 usuários de teste, cada um com permissões diferentes:

### 1. Administrador (vê e faz TUDO)
- **Usuário:** admin
- **Senha:** admin123

### 2. Gestor (gerencia funcionários)
- **Usuário:** gestor
- **Senha:** gestor123

### 3. Operador (só visualiza)
- **Usuário:** operador
- **Senha:** operador123

**Dica:** Teste com cada usuário para ver como as permissões funcionam! Repare que o operador não consegue criar/editar/deletar nada.

## 📖 Histoire - Documentação dos Componentes

### O que é o Histoire?

Histoire é como um **catálogo interativo** de todos os componentes do sistema. É tipo uma biblioteca onde você pode:

- Ver todos os componentes visuais do projeto
- Testar cada componente isoladamente
- Entender como cada componente funciona
- Ver exemplos de uso de cada componente

### Como Acessar o Histoire

```bash
npm run story:dev
```

O Histoire vai abrir em: **http://localhost:6006**

### Como Explicar o Histoire para Alguém

Quando você abrir o Histoire, vai ver uma lista à esquerda com todos os componentes. Explique assim:

1. **"Olha, cada item aqui é um componente do sistema"**
   - Exemplo: BaseButton (o botão que usamos em todo lugar)
   - Exemplo: BaseInput (os campos de texto do formulário)

2. **"Clique em um componente para ver ele funcionando"**
   - Vai aparecer o componente na tela
   - Você pode clicar e testar ele

3. **"Nos controles embaixo, você pode mudar as propriedades"**
   - Exemplo: Mude a cor do botão
   - Exemplo: Coloque o botão como "loading"
   - Veja como ele fica diferente!

4. **"Cada componente tem variantes (states)"**
   - Mostra o botão normal, desabilitado, carregando, etc
   - Assim você vê todas as possibilidades

### Por que o Histoire é Importante?

- **Documentação Visual:** Melhor que mil palavras, você VÊ como funciona
- **Testes Rápidos:** Testa o componente sem precisar rodar o sistema todo
- **Referência:** Quando for usar um componente, olha no Histoire como usar
- **Qualidade:** Garante que todos os componentes funcionam corretamente

## 🎨 Como Funcionam os Stories (Arquivos .story.vue)

### O que são Stories?

Cada componente tem 2 arquivos:
1. **BaseButton.vue** - O componente em si (código do botão)
2. **BaseButton.story.vue** - A documentação do componente (como usar o botão)

### Por que PRECISAMOS criar Stories?

✅ **Documentação automática** - Outro desenvolvedor entende como usar
✅ **Testes visuais** - Vê se o componente quebrou depois de mudar algo
✅ **Exemplos prontos** - Copia e cola o código do exemplo
✅ **Qualidade** - Componentes bem documentados = código profissional

### Estrutura de um Story

Veja o exemplo do **BaseButton.story.vue**:

```vue
<script setup lang="ts">
// 1. IMPORTAÇÕES
// Importa a função que define uma story
import { defineStory } from '@histoire/plugin-vue';
// Importa o componente que vamos documentar
import BaseButton from './BaseButton.vue';

// 2. DEFINIÇÃO DO STATE
// Aqui você define os CONTROLES que aparecerão no Histoire
// O usuário pode mudar esses valores e ver o componente mudando
defineStory({
  // Título que aparece no Histoire
  title: 'Base/BaseButton',

  // State = os valores iniciais dos controles
  state: {
    label: 'Clique aqui',      // Texto do botão
    color: 'primary',           // Cor do botão
    size: 'md',                 // Tamanho do botão
    loading: false,             // Se está carregando
    disabled: false,            // Se está desabilitado
  },

  // Variantes = diferentes estados do componente
  variants: [
    // Variante 1: Botão normal
    {
      title: 'Normal',
      state: { label: 'Botão Normal', color: 'primary' }
    },
    // Variante 2: Botão carregando
    {
      title: 'Carregando',
      state: { label: 'Salvando...', loading: true }
    },
    // Variante 3: Botão desabilitado
    {
      title: 'Desabilitado',
      state: { label: 'Não clique', disabled: true }
    }
  ]
});
</script>

<template>
  <!-- 3. TEMPLATE
       Aqui você usa o componente com os valores do state
       O Histoire vai renderizar isso e permitir mudar os valores
  -->
  <Story title="BaseButton">
    <BaseButton
      :label="state.label"
      :color="state.color"
      :size="state.size"
      :loading="state.loading"
      :disabled="state.disabled"
    />
  </Story>
</template>
```

### O que Colocar em um Story

Para cada componente, documente:

1. **Todas as propriedades (props)**
   - Se o botão aceita `label`, coloque no state
   - Se aceita `color`, coloque no state
   - Se aceita `disabled`, coloque no state

2. **Todos os estados importantes**
   - Normal
   - Carregando
   - Desabilitado
   - Com erro
   - Vazio

3. **Exemplos de uso real**
   - Como o componente é usado no sistema
   - Diferentes combinações de props

### Checklist: Quando Criar um Story?

✅ **SEMPRE** que criar um componente novo
✅ **SEMPRE** que um componente for reutilizável (usado em vários lugares)
✅ **Especialmente** para componentes base (BaseButton, BaseInput, BaseTable)
✅ **Componentes complexos** com muitas variações

### Onde Ficam os Stories?

Os stories ficam **junto com o componente**:

```
src/components/base/
  ├── BaseButton.vue          ← Componente
  ├── BaseButton.story.vue    ← Story do componente
  ├── BaseInput.vue
  ├── BaseInput.story.vue
  └── ...
```

## 🗂️ Estrutura do Projeto (Onde Está Cada Coisa)

```
employee-system/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   └── base/           # Componentes base (botões, inputs, etc)
│   │       ├── BaseButton.vue
│   │       ├── BaseInput.vue
│   │       ├── BaseTable.vue
│   │       └── BaseModal.vue
│   │
│   ├── stories/            # 📚 Documentação do Histoire (NOVO!)
│   │   └── base/          # Stories dos componentes base
│   │       ├── BaseButton.story.vue  # Variantes do BaseButton
│   │       ├── BaseButton.story.md   # Documentação em Markdown
│   │       ├── BaseInput.story.vue
│   │       ├── BaseInput.story.md
│   │       └── ...
│   │
│   ├── pages/              # Páginas do sistema
│   │   ├── LoginPage.vue
│   │   ├── DashboardPage.vue
│   │   ├── employees/      # Páginas de funcionários
│   │   └── users/          # Páginas de usuários
│   │
│   ├── layouts/            # Layouts (estrutura das páginas)
│   │   └── MainLayout.vue  # Menu lateral e cabeçalho
│   │
│   ├── router/             # Configuração das rotas
│   │   └── routes.ts       # Define quais URLs existem
│   │
│   ├── services/           # Serviços (acesso aos dados)
│   │   ├── user.service.ts
│   │   └── employee.service.ts
│   │
│   ├── utils/              # Funções utilitárias
│   │   └── permissions.ts  # Sistema de permissões
│   │
│   ├── types/              # Tipos TypeScript
│   │   └── index.ts        # Define User, Employee, etc
│   │
│   └── mocks/              # Dados de teste
│       └── data.ts         # Usuários e funcionários iniciais
│
└── README.md               # Este arquivo que você está lendo!
```

### 📁 Sobre a pasta `stories/`

Esta pasta contém toda a documentação do Histoire. Para cada componente, temos:

1. **`.story.vue`** - Arquivo com as variantes visuais do componente
2. **`.story.md`** - Documentação completa em Markdown (aparece na aba "Docs")

**Por que separar?**
- Mantém os componentes limpos (sem código de documentação)
- Organização clara: código em `components/`, docs em `stories/`
- Fácil de encontrar: tudo relacionado ao Histoire está junto

## 🛠️ Tecnologias Usadas

- **Vue 3** - Framework JavaScript para criar interfaces
- **TypeScript** - JavaScript com tipos (mais seguro)
- **Quasar** - Biblioteca de componentes visuais prontos
- **Histoire** - Ferramenta para documentar componentes
- **Vite** - Ferramenta que compila e roda o projeto super rápido

## ❓ Dúvidas Comuns

### O servidor não inicia

1. Certifique-se que não tem outro projeto rodando na porta 9000
2. Feche o terminal e abra novamente
3. Execute `npm install` de novo
4. Execute `npm run dev`

### As permissões não funcionam

1. Clique no botão de RESET (🔄) no canto inferior direito da tela de login
2. Isso vai recriar os usuários com as permissões corretas
3. Faça login novamente

### O Histoire não abre

1. Pare o `npm run dev` (Ctrl+C)
2. Execute apenas `npm run story:dev`
3. O Histoire roda em uma porta diferente (6006) do sistema principal (9000)

## 📝 Resumo dos Comandos

| Comando | O que faz |
|---------|-----------|
| `npm install` | Instala as dependências (faça 1 vez) |
| `npm run dev` | Roda o sistema |
| `npm run story:dev` | Abre o Histoire (documentação) |
| `Ctrl + C` | Para o servidor |

---

**Dica Final:** Sempre que tiver dúvida sobre como usar um componente, abra o Histoire e veja os exemplos! É muito mais fácil do que ler código.
