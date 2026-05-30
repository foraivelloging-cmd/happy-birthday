import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lwnhimkxuvjcibrmnevb.supabase.co';
const supabaseAnonKey = 'sb_publishable_jkj7SQ73gIjtK4MUaDth3A_R8h8kGTw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  const payload = {
    id: "test1",
    receiverName: "Saqib",
    creatorName: "Saqib",
    targetDate: "2026-06-05T00:00:00Z",
    customMessage: "Happy Birthday",
    photoUrl: "http://example.com/photo.jpg",
    musicUrl: "http://example.com/music.mp3",
    themePreset: "pink-romance",
    fallingEffect: "hearts",
  };
  const { data, error } = await supabase.from('app_config').upsert(payload, { onConflict: "id" }).select();
  console.log('Result:', data);
  console.log('Error:', error);
}

test();
