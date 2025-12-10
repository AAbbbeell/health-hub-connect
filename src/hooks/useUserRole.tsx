import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from './useAuth';

export type UserRole = 'admin' | 'client' | null;

export function useUserRole() {
  const { user, loading: authLoading } = useAuth();
  const [role, setRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchRole = async () => {
      if (!user) {
        setRole(null);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id)
          .single();

        if (!mounted) return;

        if (error) {
          console.error('Error fetching user role:', error);
          setRole(null);
        } else {
          setRole(data?.role || null);
        }
      } catch (err) {
        console.error('Error in fetchRole:', err);
        if (mounted) setRole(null);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    if (!authLoading) {
      fetchRole();
    }

    return () => {
      mounted = false;
    };
  }, [user, authLoading]);

  return { role, loading: authLoading || loading, isAdmin: role === 'admin' };
}
