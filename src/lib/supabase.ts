// Supabase client setup
import { createClient } from '@supabase/supabase-js';
 
// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mock-supabase-url.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'mock-anon-key-1234567890';
 
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
 
// Chat history interface
export interface ChatHistory {
  id: string;
  user_id?: string;
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
  }>;
  created_at: string;
}
 
// Save chat history to Supabase
export async function saveChatHistory(history: Omit<ChatHistory, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('chat_histories')
    .insert([{ ...history, created_at: new Date().toISOString() }])
    .select();
    
  if (error) throw error;
  return data;
}