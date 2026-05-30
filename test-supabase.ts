import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lwnhimkxuvjcibrmnevb.supabase.co';
const supabaseAnonKey = 'sb_publishable_jkj7SQ73gIjtK4MUaDth3A_R8h8kGTw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  const { data, error } = await supabase.from('app_config').upsert({ id: 'test2', replies: [{ text: 'hello' }] }, { onConflict: "id" });
  console.log('Error:', error);
}

test();

