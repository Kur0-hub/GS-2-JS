
import { supabase } from "./supabase";

// Buscar todas as áreas
export async function getAreas() {
  const { data, error } = await supabase
    .from("areas")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Erro ao buscar áreas: ${error.message}`);
  }

  return data;
}
