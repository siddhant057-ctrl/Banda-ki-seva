const SUPABASE_URL = "https://lfvcpjaargextpexqicp.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_W9x_i54se8SWlw9MsXKaOQ_HYu-2h9n";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY 
);
