import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://pfkycszeqyrysapovain.supabase.co";
const supabaseAnonKey = "sb_publishable_5vcUqIm2F5NOqf1ESZSu3w_esDGEhjm";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);