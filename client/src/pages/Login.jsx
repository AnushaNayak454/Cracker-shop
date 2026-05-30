import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff, Sparkles } from 'lucide-react';
import { useLogin } from '../hooks/useAuth';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate(form, {
      onSuccess: () => navigate('/'),
    });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-fire-500" />
            <span className="font-display text-2xl font-bold gradient-text">CrackerShop</span>
          </div>
          <h1 className="font-display text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-dark-200">Sign in to your account to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2 text-dark-100">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input"
              placeholder="you@example.com"
              required
              id="login-email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-dark-100">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input !pr-12"
                placeholder="••••••••"
                required
                id="login-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-300 hover:text-dark-100"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="btn-primary w-full !py-3"
            id="login-submit"
          >
            <LogIn className="w-5 h-5" />
            {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
          </button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-dark-500" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-dark-800 text-dark-300 text-sm">or</span>
            </div>
          </div>

          <p className="text-center text-dark-200 text-sm">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-fire-400 hover:text-fire-300 font-medium">
              Create account
            </Link>
          </p>

          {/* Demo credentials */}
          <div className="glass rounded-xl p-4 text-sm text-dark-200">
            <p className="font-medium text-dark-100 mb-2">Demo Credentials:</p>
            <p>Admin: admin@crackershop.com / admin123</p>
            <p>Customer: test@crackershop.com / test123</p>
          </div>
        </form>
      </div>
    </div>
  );
}
