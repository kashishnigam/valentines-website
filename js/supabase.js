import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://hzhwbqgrvobbnevfgdkg.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6aHdicWdydm9iYm5ldmZnZGtnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAwMjEwODUsImV4cCI6MjA4NTU5NzA4NX0.sxJebIKHU1CSsPszkt1MoD9r6gUJ2PBwufgrEL9Vdv8";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);
