
import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const useRealtimeData = (
  table: string,
  callback: (payload: any) => void
) => {
  useEffect(() => {
    const channel = supabase
      .channel('db-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: table
        },
        (payload) => callback(payload)
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, callback]);
};
