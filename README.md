# Velvet Slice 🍰

Aplicação web mobile-first de e-commerce de confeitaria artesanal.

## 🎯 Funcionalidades

### Autenticação
- ✅ Login
- ✅ Cadastro
- ✅ Redefinir Senha

### Home
- ✅ Carrossel de ofertas especiais
- ✅ Categorias de produtos (Bolo, Choco, Cupcake, Donut)
- ✅ Grade de produtos
- ✅ Sistema de busca

### Produtos
- ✅ Detalhes do produto
- ✅ Seleção de peso (1kg a 5kg)
- ✅ Avaliações
- ✅ Adicionar aos favoritos
- ✅ Adicionar ao carrinho

### Carrinho
- ✅ Visualizar itens
- ✅ Alterar quantidade
- ✅ Remover itens
- ✅ Cálculo de total + entrega
- ✅ Finalizar pedido

### Perfil do Usuário
- ✅ **Informações Pessoais** (editáveis)
  - Nome
  - Email
  - Telefone
  - Endereço
  
- ✅ **Histórico de Pedidos**
  - Lista de pedidos anteriores
  - Status e data
  - Valor total

- ✅ **Formas de Pagamento**
  - Adicionar novos cartões
  - Editar cartões existentes
  - Deletar cartões

- ✅ **Logout**
  - Sair da conta

- ✅ **Deletar Conta**
  - Modal especial com confirmação
  - Necessário digitar "DELETAR CONTA" para confirmar
  - Remove todos os dados do usuário

## 🛠️ Tecnologias

- **React** + **TypeScript**
- **React Router** (navegação)
- **Tailwind CSS v4** (estilização)
- **Context API** (gerenciamento de estado)
- **LocalStorage** (persistência de dados)
- **Lucide React** (ícones)
- **Sonner** (notificações toast)

## 📱 Design Mobile-First

A aplicação foi desenvolvida com foco em dispositivos móveis:
- Layout responsivo otimizado para telas pequenas
- Navegação por bottom navbar
- Gestos e interações mobile-friendly
- Container máximo de 480px
- Scrolls horizontais para conteúdo extenso

## 🎨 Paleta de Cores

- **Primary**: `#4f2c1d` (Marrom escuro)
- **Secondary**: `#e6642f` (Laranja)
- **Background**: `#fff6e9` (Bege claro)
- **Accent**: `#a65110` (Marrom médio)

## 📦 Estrutura de Dados

### Usuário
```typescript
{
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}
```

### Produto
```typescript
{
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  description: string;
}
```

### Item do Carrinho
```typescript
{
  ...Product;
  quantity: number;
  weight: number; // em kg
}
```

### Pedido
```typescript
{
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: string;
}
```

### Método de Pagamento
```typescript
{
  id: string;
  type: 'credit' | 'debit';
  cardNumber: string;
  holderName: string;
  expiry: string;
}
```

## 🚀 Como Usar

1. **Primeira vez**: Crie uma conta ou faça login
2. **Explorar**: Navegue pelos produtos na home
3. **Pesquisar**: Use a barra de busca para encontrar produtos específicos
4. **Adicionar ao carrinho**: Selecione o peso desejado e adicione
5. **Finalizar pedido**: Vá ao carrinho e finalize
6. **Gerenciar perfil**: Acesse a aba de perfil para editar informações

## ⚠️ Notas Importantes

- Esta é uma aplicação de demonstração com dados mockados
- Não há integração real com backend ou gateway de pagamento
- Os dados são salvos apenas no LocalStorage do navegador
- A funcionalidade de deletar conta remove TODOS os dados permanentemente

## 🔒 Segurança

- Senhas devem ter no mínimo 6 caracteres
- Confirmação obrigatória para deletar conta
- Validação de campos em todos os formulários
