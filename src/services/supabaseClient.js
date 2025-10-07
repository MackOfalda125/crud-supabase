import { createClient } from "@supabase/supabase-js"

// Initialize Supabase client
const supabaseUrl = ""
const supabaseAnonKey = ""

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Register user
export async function registerUser(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })
  return { data, error }
}

// Login user
export async function loginUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

// Fetch heroes
export async function getHeroes() {
  const { data, error } = await supabase.from("heroes").select("*")
  return { data, error }
}

// Add new hero
export async function addHero(hero) {
  const { data, error } = await supabase.from("heroes").insert([hero])
  return { data, error }
}

// Update hero
export async function updateHero(id, updates) {
  const { data, error } = await supabase
    .from("heroes")
    .update(updates)
    .eq("heroid", id);
  return { data, error };
}

// Delete hero
export async function deleteHero(id) {
  const { error } = await supabase.from("heroes").delete().eq("heroid", id);
  return { error };
}