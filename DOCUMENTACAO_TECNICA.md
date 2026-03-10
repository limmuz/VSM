# 📚 Documentação Técnica - Velvet Slice

## 🏗️ Arquitetura

### Estrutura de Pastas
```
/src
  /app
    /components        # Componentes reutilizáveis
      - Button.tsx
      - Input.tsx
      - Modal.tsx
      - Navbar.tsx
    /contexts          # Context API para gerenciamento de estado
      - AuthContext.tsx
      - CartContext.tsx
    /data              # Dados mockados
      - products.ts
    /pages             # Páginas da aplicação
      - LoginPage.tsx
      - RegisterPage.tsx
      - ResetPasswordPage.tsx
      - HomePage.tsx
      - ProductDetailPage.tsx
      - CartPage.tsx
      - ProfilePage.tsx
      - SearchPage.tsx
    - App.tsx          # Componente raiz
    - routes.ts        # Configuração de rotas
  /imports             # Componentes e assets importados do Figma
  /styles              # Estilos globais
    - fonts.css
    - theme.css
```

## 🔧 Tecnologias e Dependências

### Core
- **React 18.3.1** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite 6.3.5** - Build tool

### Roteamento
- **react-router 7.13.0** - Navegação SPA

### Estilização
- **Tailwind CSS 4.1.12** - Utility-first CSS
- **@tailwindcss/vite** - Plugin Vite

### UI/UX
- **lucide-react 0.487.0** - Ícones
- **sonner 2.0.3** - Toast notifications

### Gerenciamento de Estado
- **Context API** (nativo React)
- **LocalStorage** (persistência)

## 📦 Gerenciamento de Estado

### AuthContext

**Localização:** `/src/app/contexts/AuthContext.tsx`

**Responsabilidades:**
- Autenticação de usuários
- Registro de novos usuários
- Atualização de dados do usuário
- Logout
- Deleção de conta

**Estado:**
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

const AuthContext = {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  deleteAccount: () => void;
  isAuthenticated: boolean;
}
```

**Persistência:**
- Chave LocalStorage: `velvet_user`

### CartContext

**Localização:** `/src/app/contexts/CartContext.tsx`

**Responsabilidades:**
- Adicionar produtos ao carrinho
- Remover produtos
- Atualizar quantidades
- Calcular totais
- Limpar carrinho

**Estado:**
```typescript
interface CartItem extends Product {
  quantity: number;
  weight: number; // em kg
}

const CartContext = {
  items: CartItem[];
  addToCart: (product: Product, weight: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}
```

**Persistência:**
- Chave LocalStorage: `velvet_cart`

## 🗂️ Estrutura de Dados LocalStorage

### Usuário (`velvet_user`)
```json
{
  "id": "1",
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "(11) 98765-4321",
  "address": "Rua das Flores, 123, São Paulo - SP"
}
```

### Carrinho (`velvet_cart`)
```json
[
  {
    "id": "1",
    "name": "Bolo de Chocolate",
    "category": "Bolo",
    "price": 95.00,
    "rating": 5.0,
    "image": "...",
    "description": "...",
    "quantity": 2,
    "weight": 1
  }
]
```

### Pedidos (`velvet_orders`)
```json
[
  {
    "id": "1678901234567",
    "items": [...],
    "total": 200.00,
    "date": "2026-03-09T10:30:00.000Z",
    "status": "Confirmado"
  }
]
```

### Métodos de Pagamento (`velvet_payment_methods`)
```json
[
  {
    "id": "1678901234567",
    "type": "credit",
    "cardNumber": "1234567890123456",
    "holderName": "JOAO SILVA",
    "expiry": "12/28"
  }
]
```

## 🛣️ Rotas

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/` | Redirect → `/login` | Raiz |
| `/login` | LoginPage | Autenticação |
| `/register` | RegisterPage | Cadastro |
| `/reset-password` | ResetPasswordPage | Redefinir senha |
| `/home` | HomePage | Página inicial |
| `/products/:id` | ProductDetailPage | Detalhes do produto |
| `/cart` | CartPage | Carrinho de compras |
| `/profile` | ProfilePage | Perfil do usuário |
| `/search` | SearchPage | Busca de produtos |
| `*` | Redirect → `/login` | Rotas não encontradas |

## 🎨 Design System

### Paleta de Cores
```css
--primary: #4f2c1d     /* Marrom escuro */
--secondary: #e6642f   /* Laranja */
--background: #fff6e9  /* Bege claro */
--accent: #a65110      /* Marrom médio */
```

### Tipografia
- **Newsreader** - Títulos e textos principais
- **Poppins** - Textos secundários e UI
- **Josefin Sans** - Links e textos auxiliares

### Breakpoints
```css
Mobile-first: 320px - 480px (container max: 480px)
```

## 🔒 Segurança

### Validações

#### Login/Registro
- Email obrigatório e formato válido
- Senha mínima de 6 caracteres
- Confirmação de senha obrigatória no registro

#### Edição de Perfil
- Todos os campos validados antes de salvar
- Feedback visual de erros

#### Métodos de Pagamento
- Número do cartão obrigatório (16 dígitos)
- Nome no cartão obrigatório
- Data de validade no formato MM/AA

#### Deleção de Conta
- Confirmação especial: digitar exatamente "DELETAR CONTA"
- Case-sensitive
- Popup com aviso de ação irreversível

## 📱 Responsividade

### Mobile-First Approach
```css
/* Container principal */
#root {
  max-width: 480px;
  margin: 0 auto;
}

/* Prevenção de scroll horizontal */
html, body {
  overflow-x: hidden;
}
```

### Navbar Fixa
```css
position: fixed;
bottom: 22px;
z-index: 50;
```

### Scrolls Horizontais
- Carrossel de ofertas
- Categorias
- Seleção de peso do produto
- Métodos de pagamento

## 🔄 Fluxo de Dados

### Adicionar ao Carrinho
```
ProductDetailPage
  ↓ (seleciona peso)
  ↓ (clica em "Adicionar")
CartContext.addToCart()
  ↓ (atualiza estado)
  ↓ (salva no LocalStorage)
Navbar (atualiza contador)
  ↓ (toast de sucesso)
```

### Finalizar Pedido
```
CartPage
  ↓ (clica em "Finalizar")
Cria objeto Order
  ↓
Salva em velvet_orders
  ↓
Limpa carrinho (clearCart)
  ↓
Navega para /profile/orders
  ↓ (toast de sucesso)
```

### Deletar Conta
```
ProfilePage
  ↓ (clica em "Deletar Conta")
Modal especial aberto
  ↓ (usuário digita "DELETAR CONTA")
  ↓ (validação)
AuthContext.deleteAccount()
  ↓ (remove velvet_user)
  ↓ (remove velvet_cart)
  ↓ (remove velvet_orders)
  ↓ (remove velvet_payment_methods)
  ↓ (logout automático)
Navega para /login
  ↓ (toast de sucesso)
```

## 🧪 Testes Manuais Recomendados

### Fluxo Completo
1. ✅ Criar conta
2. ✅ Fazer login
3. ✅ Navegar pela home
4. ✅ Buscar produto
5. ✅ Adicionar ao carrinho (diferentes pesos)
6. ✅ Remover item do carrinho
7. ✅ Alterar quantidade
8. ✅ Finalizar pedido
9. ✅ Ver histórico de pedidos
10. ✅ Editar perfil
11. ✅ Adicionar método de pagamento
12. ✅ Editar método de pagamento
13. ✅ Deletar método de pagamento
14. ✅ Logout
15. ✅ Fazer login novamente
16. ✅ Deletar conta

### Edge Cases
- Carrinho vazio
- Busca sem resultados
- Tentativa de deletar conta com texto errado
- Navegação sem estar logado
- Produto não encontrado
- Formulários com campos vazios

## 🚀 Performance

### Otimizações Implementadas
- ✅ Lazy loading de rotas (React Router)
- ✅ LocalStorage para cache de dados
- ✅ Componentes funcionais (React Hooks)
- ✅ CSS utilitário (Tailwind)
- ✅ SVG otimizados do Figma

### Métricas Esperadas
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Bundle size: < 500KB (gzipped)

## 🐛 Debugging

### LocalStorage Inspector
```javascript
// Ver todos os dados
console.log({
  user: localStorage.getItem('velvet_user'),
  cart: localStorage.getItem('velvet_cart'),
  orders: localStorage.getItem('velvet_orders'),
  payments: localStorage.getItem('velvet_payment_methods')
});

// Limpar tudo
localStorage.clear();
```

### React DevTools
- Inspecionar Contexts
- Verificar estado dos componentes
- Analisar re-renders

## 📝 Convenções de Código

### Nomenclatura
- **Componentes:** PascalCase (`HomePage.tsx`)
- **Hooks:** camelCase com prefixo `use` (`useAuth`)
- **Tipos:** PascalCase (`User`, `CartItem`)
- **Constantes:** UPPER_SNAKE_CASE (se necessário)

### Organização de Imports
```typescript
// 1. React e bibliotecas externas
import { useState } from 'react';
import { useNavigate } from 'react-router';

// 2. Componentes
import { Navbar } from '../components/Navbar';

// 3. Contexts e hooks
import { useAuth } from '../contexts/AuthContext';

// 4. Dados e tipos
import { products } from '../data/products';

// 5. Assets (SVG, imagens)
import svgPaths from '../../imports/svg-xxx';
```

## 🔮 Possíveis Extensões Futuras

### Backend Integration
- Integração com API REST
- Autenticação JWT
- Database real (PostgreSQL, MongoDB)

### Funcionalidades
- Sistema de favoritos persistente
- Avaliações de produtos
- Chat de suporte
- Cupons de desconto
- Programa de fidelidade
- Rastreamento de pedidos
- Notificações push

### UX/UI
- Modo escuro
- Animações avançadas
- Skeleton loading
- Infinite scroll
- Imagens otimizadas (WebP)

### Integração de Pagamento
- Stripe
- PayPal
- Pix (Brasil)

---

**Desenvolvido seguindo as melhores práticas de React e TypeScript**
