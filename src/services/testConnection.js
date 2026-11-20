
import { supabase } from "./supabase";

export async function testConnection() {
  const { data, error } = await supabase
    .from("areas")
    .select("id")
    .limit(1);

  if (error) {
    console.error("Erro na conexão:", error.message);
    return false;
  }

  console.log("Conexão com Supabase funcionando!", data);
  return true;
}
