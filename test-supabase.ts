import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lwnhimkxuvjcibrmnevb.supabase.co';
const supabaseAnonKey = 'sb_publishable_jkj7SQ73gIjtK4MUaDth3A_R8h8kGTw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  const { error } = await supabase.rpc('execute_sql', { query: `
    CREATE TABLE IF NOT EXISTS admin_config (
      id integer PRIMARY KEY DEFAULT 1,
      password text NOT NULL
    );
    INSERT INTO admin_config (id, password) VALUES (1, 'saqibadmin_secure2026')
    ON CONFLICT (id) DO NOTHING;
  `});
  console.log('Error:', error);
}

test();
