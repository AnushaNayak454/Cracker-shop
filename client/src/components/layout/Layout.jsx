import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useGetMe } from '../../hooks/useAuth';
import { useGetCart } from '../../hooks/useCart';
import useAuthStore from '../../stores/authStore';

export default function Layout() {
  // Bootstrap: fetch current user on mount
  const { isSuccess } = useGetMe();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  // Only fetch cart when user is authenticated
  useGetCart(isAuthenticated);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
