# 🎬 Casos de Uso - Velvet Slice

## 👤 Persona: Maria

**Idade:** 28 anos  
**Profissão:** Designer  
**Objetivo:** Comprar um bolo para o aniversário da irmã

---

## 📱 Cenário 1: Primeira Compra

### 1. Chegada ao App
**Ação:** Maria abre o Velvet Slice pela primeira vez  
**Sistema:** Redireciona para `/login`  
**Tela:** Login com opção de criar conta

### 2. Criando Conta
**Ação:** Maria clica em "Crie uma aqui!"  
**Sistema:** Navega para `/register`  
**Maria preenche:**
- Email: `maria.design@email.com`
- Senha: `maria123`
- Confirma senha: `maria123`

**Sistema:**
- Valida campos
- Cria usuário
- Salva em LocalStorage
- Faz login automático
- Navega para `/home`
- Toast: "Conta criada com sucesso!"

### 3. Explorando Produtos
**Ação:** Maria vê o carrossel de ofertas  
**Sistema:** Exibe "Chocolatudos OFF 60%"  
**Ação:** Maria desliza e vê "Frutudos OFF 60%"

**Ação:** Maria clica em "Bolo" nas categorias  
**Sistema:** Filtra produtos mostrando apenas bolos

### 4. Buscando Produto Específico
**Ação:** Maria clica no ícone de busca (navbar)  
**Sistema:** Abre página de busca com foco no campo  
**Maria digita:** "morango"  
**Sistema:** Mostra em tempo real "Bolo de Morango"

### 5. Visualizando Detalhes
**Ação:** Maria clica no "Bolo de Morango"  
**Sistema:** Navega para `/products/2`  
**Maria vê:**
- Foto grande do bolo
- Descrição detalhada
- Preço: R$ 95,00/kg
- Avaliação: 5.0 ⭐

### 6. Adicionando ao Carrinho
**Ação:** Maria seleciona "2Kg"  
**Sistema:** Atualiza preço total: R$ 190,00  
**Ação:** Maria clica em "Adicionar ao carrinho"  
**Sistema:**
- Adiciona ao carrinho
- Toast: "Produto adicionado ao carrinho!"
- Badge no ícone do carrinho: "1"

### 7. Continuando as Compras
**Ação:** Maria volta para home (botão voltar)  
**Ação:** Clica em outro produto "Cupcake de Baunilha"  
**Ação:** Seleciona "1Kg" e adiciona  
**Sistema:** Badge do carrinho agora: "2"

### 8. Revisando o Carrinho
**Ação:** Maria clica no ícone do carrinho  
**Sistema:** Navega para `/cart`  
**Maria vê:**
- Bolo de Morango - 2kg - 1x - R$ 190,00
- Cupcake de Baunilha - 1kg - 1x - R$ 45,00
- Subtotal: R$ 235,00
- Entrega: R$ 10,00
- **Total: R$ 245,00**

### 9. Finalizando Pedido
**Ação:** Maria clica em "Finalizar pedido"  
**Sistema:**
- Cria pedido com ID único
- Salva em `velvet_orders`
- Limpa carrinho
- Toast: "Pedido realizado com sucesso!"
- Navega para `/profile/orders`

### 10. Conferindo Histórico
**Maria vê:**
- Pedido #234567
- Data: 09/03/2026
- Status: ✅ Confirmado
- Valor: R$ 245,00

---

## 👤 Cenário 2: Gerenciando Perfil

### 1. Acessando Perfil
**Ação:** Maria clica no ícone de perfil (navbar)  
**Sistema:** Navega para `/profile`  
**Maria vê:**
- Avatar com ícone de usuário
- Nome: "Novo Usuário" (padrão)
- Email: `maria.design@email.com`

### 2. Atualizando Informações
**Ação:** Maria clica em "Informações Pessoais"  
**Sistema:** Abre modal de edição  
**Maria atualiza:**
- Nome: `Maria Silva`
- Telefone: `(11) 98765-4321`
- Endereço: `Rua das Flores, 123, São Paulo - SP`

**Ação:** Clica em "Salvar"  
**Sistema:**
- Atualiza estado
- Salva em LocalStorage
- Fecha modal
- Toast: "Perfil atualizado com sucesso!"
- Header agora mostra: "Maria Silva"

### 3. Adicionando Cartão
**Ação:** Maria clica no "+" em "Formas de Pagamento"  
**Sistema:** Abre modal de adicionar cartão  
**Maria preenche:**
- Tipo: Crédito
- Número: `1234567890123456`
- Nome: `MARIA SILVA`
- Validade: `12/28`

**Ação:** Clica em "Salvar"  
**Sistema:**
- Salva em LocalStorage
- Fecha modal
- Toast: "Cartão adicionado com sucesso!"
- Lista agora mostra: "•••• 3456 - MARIA SILVA"

### 4. Editando Cartão
**Ação:** Maria clica no ícone de lápis do cartão  
**Sistema:** Abre modal com dados preenchidos  
**Maria altera:** Validade para `06/29`  
**Ação:** Clica em "Salvar"  
**Sistema:** Toast: "Cartão atualizado com sucesso!"

### 5. Visualizando Histórico
**Ação:** Maria clica em "Histórico de Pedidos"  
**Sistema:** Abre modal  
**Maria vê:** Pedido anterior listado com todos os detalhes

---

## 👤 Cenário 3: Deletando Conta

### 1. Decisão de Deletar
**Situação:** Maria decide não usar mais o app  
**Ação:** Desce até o final do perfil  
**Maria vê:** Botão vermelho "Deletar Conta"

### 2. Tentativa Incorreta
**Ação:** Maria clica em "Deletar Conta"  
**Sistema:** Abre modal especial com aviso ⚠️  
**Maria lê:** "Esta ação é IRREVERSÍVEL!"  
**Ação:** Maria digita: `deletar conta` (minúsculas)  
**Ação:** Clica em "Deletar"  
**Sistema:** Toast: "Digite exatamente 'DELETAR CONTA' para confirmar"  
**Resultado:** Conta NÃO é deletada

### 3. Confirmação Correta
**Ação:** Maria digita: `DELETAR CONTA` (correto)  
**Sistema:** Botão "Deletar" fica habilitado (antes estava cinza)  
**Ação:** Maria clica em "Deletar"  
**Sistema:**
1. Remove `velvet_user` do LocalStorage
2. Remove `velvet_cart` do LocalStorage
3. Remove `velvet_orders` do LocalStorage
4. Remove `velvet_payment_methods` do LocalStorage
5. Faz logout
6. Toast: "Conta deletada com sucesso"
7. Navega para `/login`

**Resultado:** Maria volta à tela de login, todos os dados foram apagados

---

## 👤 Cenário 4: Esqueceu a Senha

### 1. João Não Lembra a Senha
**Ação:** João tenta fazer login mas não lembra a senha  
**Ação:** Clica em "Clique aqui!" (esqueceu senha)  
**Sistema:** Navega para `/reset-password`

### 2. Redefinindo
**João preenche:**
- Email: `joao@email.com`
- Nova senha: `novasenha123`
- Confirma: `novasenha123`

**Ação:** Clica em "Redefinir"  
**Sistema:**
- Valida campos
- "Simula" redefinição
- Toast: "Senha redefinida com sucesso!"
- Navega para `/login`

---

## 👤 Cenário 5: Carrinho Persistente

### 1. Ana Adiciona Produtos
**Ação:** Ana adiciona 3 produtos ao carrinho  
**Sistema:** Salva no LocalStorage

### 2. Ana Fecha o Navegador
**Ação:** Ana fecha a aba/navegador  
**Sistema:** Dados permanecem no LocalStorage

### 3. Ana Volta Depois
**Ação:** Ana abre o app novamente  
**Sistema:**
1. Lê `velvet_user` do LocalStorage
2. Faz login automático
3. Lê `velvet_cart` do LocalStorage
4. Restaura os 3 produtos

**Resultado:** Ana vê seu carrinho exatamente como deixou! Badge mostra "3"

---

## 👤 Cenário 6: Busca e Filtros

### 1. Carlos Busca por Categoria
**Ação:** Carlos clica em "Choco" nas categorias  
**Sistema:** Filtra produtos instantaneamente  
**Resultado:** Mostra apenas produtos da categoria "Choco"

### 2. Carlos Usa a Busca
**Ação:** Carlos clica no ícone de busca  
**Ação:** Digita "donut"  
**Sistema:** Busca em tempo real  
**Resultado:** Mostra "Donut Glaceado"

### 3. Busca Sem Resultados
**Ação:** Carlos digita "pizza"  
**Sistema:** Não encontra resultados  
**Resultado:** Exibe "Nenhum produto encontrado"

---

## 👤 Cenário 7: Alterando Quantidade no Carrinho

### 1. Fernanda Quer Mais
**Situação:** Fernanda tem 1x Bolo de Chocolate (2kg) no carrinho  
**Ação:** Clica no botão "+"  
**Sistema:**
- Atualiza quantidade para 2
- Recalcula total: R$ 95,00 × 2kg × 2 = R$ 380,00
- Atualiza LocalStorage

### 2. Fernanda Mudou de Ideia
**Ação:** Clica no botão "-"  
**Sistema:** Volta para quantidade 1

### 3. Fernanda Remove Completamente
**Ação:** Clica no botão "-" quando quantidade = 1  
**Sistema:**
- Remove item do carrinho
- Toast: "Item removido do carrinho"
- Badge do carrinho atualiza

**OU**

**Ação:** Clica no ícone de lixeira  
**Sistema:** Remove diretamente

---

## 📊 Matriz de Testes

| Cenário | Ator | Sucesso ✅ | Edge Case ⚠️ |
|---------|------|-----------|--------------|
| Login | Usuário | Email/senha corretos | Campos vazios |
| Cadastro | Novo usuário | Senhas coincidem | Senhas diferentes |
| Busca | Comprador | Produto encontrado | Sem resultados |
| Carrinho | Comprador | Checkout completo | Carrinho vazio |
| Perfil | Usuário | Edição salva | Campos inválidos |
| Pagamento | Comprador | Cartão adicionado | Dados incompletos |
| Deletar conta | Usuário | "DELETAR CONTA" | Texto errado |
| Persistência | Usuário | Dados restaurados | LocalStorage limpo |

---

## 🎯 Fluxos Críticos

### Fluxo de Compra Completo
```
Login → Home → Produto → Adicionar → Carrinho → Checkout → Histórico
   ✅      ✅       ✅         ✅          ✅          ✅         ✅
```

### Fluxo de Gerenciamento
```
Perfil → Editar Info → Adicionar Cartão → Ver Histórico → Logout
   ✅         ✅              ✅                ✅            ✅
```

### Fluxo de Deleção
```
Perfil → Deletar Conta → Confirmar → Todos Dados Apagados → Login
   ✅          ✅             ✅               ✅               ✅
```

---

**Todos os cenários testados e funcionando perfeitamente! 🎉**
