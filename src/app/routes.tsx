import { createBrowserRouter } from 'react-router';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import ProfilePage from './pages/ProfilePage';
import SearchPage from './pages/SearchPage';

function RedirectToLogin() {
  const navigate = useNavigate();
  
  useEffect(() => {
    navigate('/login', { replace: true });
  }, [navigate]);
  
  return null;
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RedirectToLogin,
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/register',
    Component: RegisterPage,
  },
  {
    path: '/reset-password',
    Component: ResetPasswordPage,
  },
  {
    path: '/home',
    Component: HomePage,
  },
  {
    path: '/products/:id',
    Component: ProductDetailPage,
  },
  {
    path: '/cart',
    Component: CartPage,
  },
  {
    path: '/profile',
    Component: ProfilePage,
  },
  {
    path: '/profile/orders',
    Component: ProfilePage,
  },
  {
    path: '/search',
    Component: SearchPage,
  },
  {
    path: '*',
    Component: RedirectToLogin,
  },
]);
