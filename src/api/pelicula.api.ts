import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type pelicula = {
  id: number;
  categoria: number;
  categoria_nombre?: string;
  Categoria: string;
  anio: number;
  nombre: string;
  color?: string;
  creado_en?: string;
};

export async function listpeliculasPublicApi() {
  const { data } = await http.get<Paginated<pelicula>>("/api/peliculas/");
  return data; // { ... , results: [] }
}

export async function listpeliculasAdminApi() {
  const { data } = await http.get<Paginated<pelicula>>("/api/peliculas/");
  return data;
}

export async function createpeliculaApi(payload: Omit<pelicula, "id">) {
  const { data } = await http.post<pelicula>("/api/peliculas/", payload);
  return data;
}

export async function updatepeliculaApi(id: number, payload: Partial<pelicula>) {
  const { data } = await http.put<pelicula>(`/api/peliculas/${id}/`, payload);
  return data;
}

export async function deletepeliculaApi(id: number) {
  await http.delete(`/api/peliculas/${id}/`);
}



