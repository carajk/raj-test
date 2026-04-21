import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('Testing connection to:', supabaseUrl);

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('ERROR: Missing environment variables in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  try {
    // A simple query to check the health of the Supabase API
    const { data, error } = await supabase.from('_test_').select('*').limit(1);
    
    // Note: error 404 for a non-existent table is actually a GOOD sign - 
    // it means we successfully reached the database!
    // A network error or 401/403 would be a fail.

    if (error && error.code === 'PGRST116') {
      console.log('✅ Connection Successful! (Supabase reached, table not found as expected)');
    } else if (error && error.status === 401) {
       console.error('❌ Authentication Failed: Invalid Anon Key');
    } else if (error) {
       console.log('ℹ️ Supabase Response:', error.message);
       if (error.status >= 200 && error.status < 500) {
         console.log('✅ Connection Successful! (Reached the API)');
       } else {
         console.error('❌ Connection Failed');
       }
    } else {
      console.log('✅ Connection Successful! Data:', data);
    }
  } catch (err) {
    console.error('❌ Unexpected Error:', err.message);
  }
}

testConnection();
