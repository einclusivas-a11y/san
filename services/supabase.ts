
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const logUserMovement = async (action: string, details?: any) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    await supabase.from('user_movements').insert({
      user_id: user.id,
      action,
      details
    });
  }
};
