import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type categoria = { id: number; nombre: string };

export async function listcategoriasApi() {
  const { data } = await http.get<Paginated<categoria>>("/api/categorias/");
  return data; // { count, next, previous, results }
}

export async function createcategoriaApi(nombre: string) {
  const { data } = await http.post<categoria>("/api/categorias/", { nombre });
  return data;
}

export async function updatecategoriaApi(id: number, nombre: string) {
  const { data } = await http.put<categoria>(`/api/categorias/${id}/`, { nombre });
  return data;
}

export async function deletecategoriaApi(id: number) {
  await http.delete(`/api/categorias/${id}/`);
}