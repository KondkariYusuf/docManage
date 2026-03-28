import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROLE_LABELS, Role } from '@/data/types';
import { mockUsers } from '@/data/mockData';

const LoginPage = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role>('principal');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  const user = mockUsers.find(u => u.role === selectedRole);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div
            className="inline-block bg-primary text-primary-foreground px-8 py-4 border-[3px] border-foreground mb-4"
            style={{ boxShadow: '6px 6px 0px hsl(150 10% 10%)' }}
          >
            <h1 className="text-4xl font-mono font-bold tracking-tighter">AICP</h1>
          </div>
          <p className="text-lg font-bold uppercase tracking-widest text-muted-foreground">
            Anjuman Institute Compliance Portal
          </p>
        </div>

        {/* Login Form */}
        <div
          className="bg-card border-[3px] border-foreground p-8"
          style={{ boxShadow: '6px 6px 0px hsl(150 10% 10%)' }}
        >
          <h2 className="text-2xl font-mono font-bold mb-6 uppercase">Sign In</h2>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-sm font-bold uppercase tracking-wider block mb-2">
                Role (Demo)
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as Role)}
                className="brutal-input"
              >
                {(Object.entries(ROLE_LABELS) as [Role, string][]).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-bold uppercase tracking-wider block mb-2">Email</label>
              <input
                type="email"
                value={user?.email || ''}
                readOnly
                className="brutal-input"
              />
            </div>

            <div>
              <label className="text-sm font-bold uppercase tracking-wider block mb-2">Password</label>
              <input
                type="password"
                value="••••••••"
                readOnly
                className="brutal-input"
              />
            </div>

            <button type="submit" className="brutal-button w-full">
              Login →
            </button>
          </form>

          <p className="text-xs text-muted-foreground mt-4 text-center font-medium">
            This is a demo. Select a role and click Login.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
