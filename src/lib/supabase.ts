import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || 'https://lwnhimkxuvjcibrmnevb.supabase.co';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_jkj7SQ73gIjtK4MUaDth3A_R8h8kGTw';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  global: {
    headers: {
      'x-saqib-app-secret': 'saqib_secure_frontend_2026'
    }
  }
});

export type AppConfig = {
  id?: string; // We'll use text-based IDs (slugs) to handle dynamic shareable pages perfectly
  owner_id?: string;
  receiverName: string;
  creatorName?: string;
  targetDate: string;
  customMessage: string;
  photoUrl: string;
  musicUrl: string;
  galleryImages?: string[];
  coupleImages?: string[];
  galleryCaptions?: string[];
  coupleCaptions?: string[];
  themePreset?: string; // 'pink-romance', 'midnight-galaxy', 'golden-luxury', 'neon-vibe', 'emerald-garden'
  fallingEffect?: string; // 'hearts', 'balloons', 'stars', 'sakura', 'snow'
  challengeQuestion?: string; // Sweet gatekeeper security question
  challengeAnswer?: string;
};

export const DEFAULT_CONFIG: AppConfig = {
  id: "saqib",
  receiverName: "Saqib",
  creatorName: "Saqib",
  targetDate: "2026-06-05T00:00:00Z",
  customMessage: "Happy Birthday Saqib, my love ❤️\n\nIt's your special day...\nand every reminder of you makes my heart smile.\nSomewhere in your laughter and happiness,\nmy whole world exists. ✨\n\nYou are the kind of person\nwho turns ordinary moments into beautiful memories.\n\nNo matter how many birthdays come and go,\nI'll always choose you, every single time.\n\nYou're my always and forever. 🌎\n\nMy safe place, my happiness, my favorite person.\nI hope this year brings you endless smiles, peace,\nand all the love your heart deserves.\n\nHappy birthday again, my Saqib. 🎂",
  photoUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&h=400&q=80",
  musicUrl: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=acoustic-vibe-113228.mp3",
  galleryImages: [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&h=300&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&h=300&q=80",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&h=300&q=80"
  ],
  coupleImages: [
    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=300&h=300&q=80",
    "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=300&h=300&q=80"
  ],
  galleryCaptions: [
    "Your beautiful smile lights up local spaces 🌸",
    "Your eyes contain my entire cosmic slate 🌎",
    "Late night giggles and beautiful conversations 💬",
    "Our future starts together, hand-in-hand ✨"
  ],
  coupleCaptions: [
    "Our delicious favorite midnight dessert dates 🍰",
    "Warm sunset views together over the horizon 🌅",
    "Magical amusement parks and endless joyrides 🎡"
  ],
  themePreset: "pink-romance",
  fallingEffect: "hearts",
  challengeQuestion: "",
  challengeAnswer: ""
};

// Fallback direct local Storage backend support to make it bulletproof
export const fallbackDatabase = {
  save: (slug: string, config: AppConfig) => {
    try {
      localStorage.setItem(`bday_card_${slug}`, JSON.stringify({ ...config, id: slug }));
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  },
  get: (slug: string): AppConfig | null => {
    try {
      const data = localStorage.getItem(`bday_card_${slug}`);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error(e);
      return null;
    }
  },
  getAll: (): AppConfig[] => {
    try {
      const list: AppConfig[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith('bday_card_')) {
          const raw = localStorage.getItem(key);
          if (raw) list.push(JSON.parse(raw));
        }
      }
      return list;
    } catch {
      return [];
    }
  }
};
