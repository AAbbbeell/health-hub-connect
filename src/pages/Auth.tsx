import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const { signInWithMagicLink, signInWithPassword } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = (location.state as any)?.from?.pathname || '/';

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await signInWithMagicLink(email);
      setStatus('Check your email for a sign-in link.');
    } catch (err: any) {
      console.error(err);
      setStatus(err.message || 'Error sending magic link');
    }
  };

  const handlePasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await signInWithPassword(email, password);
      navigate(from, { replace: true });
    } catch (err: any) {
      console.error(err);
      setStatus(err.message || 'Error signing in');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
        <h2 className="font-display text-2xl font-bold mb-2">Sign In</h2>
        <p className="text-sm text-muted-foreground mb-4">Sign in to access protected pages.</p>

        <form onSubmit={handlePasswordSignIn} className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full mt-1 px-3 py-2 rounded-lg bg-muted/50 border border-border"
            />
          </div>

          <div>
            <label className="text-sm text-muted-foreground">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-lg bg-muted/50 border border-border"
            />
          </div>

          <div className="flex gap-2">
            <Button type="submit">Sign in</Button>
            <Button type="button" variant="outline" onClick={handleMagicLink}>Send Magic Link</Button>
          </div>
        </form>

        {status && <p className="mt-4 text-sm">{status}</p>}
      </div>
    </div>
  );
}
