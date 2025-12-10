import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useUserRole } from '@/hooks/useUserRole';

export default function RequireAdmin({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: roleLoading } = useUserRole();
  const navigate = useNavigate();

  if (authLoading || roleLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-muted-foreground">Verifying permissions...</p>
      </div>
    );
  }

  if (!user) {
    navigate('/auth', { replace: true });
    return null;
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="bg-card rounded-2xl p-6 shadow-card border border-border max-w-md mx-auto text-center">
          <h2 className="font-display text-xl font-bold mb-2">Access Denied</h2>
          <p className="text-muted-foreground mb-4">You need admin privileges to access this page.</p>
          <button
            onClick={() => navigate('/clients')}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg"
          >
            Go to Clients
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
