import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  deleteAccount: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Carregar usuário do localStorage
    const savedUser = localStorage.getItem('velvet_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simular login
    const mockUser: User = {
      id: '1',
      name: 'Usuário Velvet',
      email: email,
      phone: '(11) 98765-4321',
      address: 'Rua das Flores, 123, São Paulo - SP',
    };
    setUser(mockUser);
    localStorage.setItem('velvet_user', JSON.stringify(mockUser));
    return true;
  };

  const register = async (email: string, password: string): Promise<boolean> => {
    // Simular cadastro
    const mockUser: User = {
      id: '1',
      name: 'Novo Usuário',
      email: email,
      phone: '',
      address: '',
    };
    setUser(mockUser);
    localStorage.setItem('velvet_user', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('velvet_user');
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('velvet_user', JSON.stringify(updatedUser));
    }
  };

  const deleteAccount = () => {
    setUser(null);
    localStorage.removeItem('velvet_user');
    localStorage.removeItem('velvet_cart');
    localStorage.removeItem('velvet_orders');
    localStorage.removeItem('velvet_payment_methods');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateUser,
        deleteAccount,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
