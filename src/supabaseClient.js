import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://nzgungmuytidxojuiqdx.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56Z3VuZ211eXRpZHhvanVpcWR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0NTM4ODAsImV4cCI6MjA4OTAyOTg4MH0.ybFMF96-EI7Mz-qzS07nTPHd1zhO6wmsonC-If1UQIw";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
