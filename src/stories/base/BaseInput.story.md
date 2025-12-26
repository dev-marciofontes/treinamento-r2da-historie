# BaseInput - Campo de Entrada

Componente de input reutilizável baseado no `q-input` do Quasar.

## 📌 Quando usar

- Formulários de cadastro e edição
- Campos de texto, email, senha, números
- Qualquer entrada de dados do usuário

## 🎨 Tipos disponíveis

| Tipo | Uso |
|------|-----|
| `text` | Texto simples (padrão) |
| `email` | Email com validação |
| `password` | Senha (oculta caracteres) |
| `number` | Apenas números |
| `tel` | Telefone |
| `url` | URL |

## 💡 Exemplos de uso

### Input simples

```vue
<BaseInput
  v-model="name"
  label="Nome"
  placeholder="Digite seu nome"
/>
```

### Input com ícone

```vue
<BaseInput
  v-model="search"
  label="Buscar"
  icon="search"
  placeholder="Buscar funcionário..."
/>
```

### Input obrigatório com hint

```vue
<BaseInput
  v-model="username"
  label="Username"
  :required="true"
  hint="Mínimo 3 caracteres"
  placeholder="Digite seu username"
/>
```

### Input de email

```vue
<BaseInput
  v-model="email"
  label="Email"
  type="email"
  placeholder="exemplo@email.com"
/>
```

### Input de senha

```vue
<BaseInput
  v-model="password"
  label="Senha"
  type="password"
  placeholder="Digite sua senha"
/>
```

### Input desabilitado

```vue
<BaseInput
  v-model="readonly"
  label="Somente leitura"
  :disabled="true"
/>
```

## ⚙️ Propriedades

| Propriedade | Tipo | Padrão | Descrição |
|-------------|------|--------|-----------|
| `modelValue` | `string \| number` | - | Valor do input (v-model) |
| `label` | `string` | - | Rótulo do campo |
| `placeholder` | `string` | - | Texto de placeholder |
| `type` | `string` | `'text'` | Tipo do input (text, email, password, number, tel, url) |
| `icon` | `string` | - | Ícone (Material Icons) |
| `hint` | `string` | - | Texto de ajuda abaixo do campo |
| `required` | `boolean` | `false` | Campo obrigatório |
| `disabled` | `boolean` | `false` | Campo desabilitado |
| `readonly` | `boolean` | `false` | Somente leitura |
| `error` | `string` | - | Mensagem de erro |
| `maxlength` | `number` | - | Tamanho máximo |

## 🎯 Eventos

| Evento | Descrição |
|--------|-----------|
| `@update:modelValue` | Valor alterado |
| `@focus` | Campo focado |
| `@blur` | Campo perdeu foco |

## 💡 Dicas

- Use `required` para campos obrigatórios
- Use `hint` para orientar o usuário
- Use `error` para mostrar mensagens de validação
- Use `disabled` para campos que não podem ser editados
