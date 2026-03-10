import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#fff6e9',
              color: '#4f2c1d',
              border: '1px solid #4f2c1d',
              fontFamily: "Poppins:Regular, sans-serif",
            },
          }}
        />
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
  );
}