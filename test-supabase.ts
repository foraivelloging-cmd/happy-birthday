import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lwnhimkxuvjcibrmnevb.supabase.co';
const supabaseAnonKey = 'sb_publishable_jkj7SQ73gIjtK4MUaDth3A_R8h8kGTw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  const { error } = await supabase.rpc('execute_sql', { query: 'ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "owner_id" UUID;' });
  console.log('Error:', error);
}

test();

