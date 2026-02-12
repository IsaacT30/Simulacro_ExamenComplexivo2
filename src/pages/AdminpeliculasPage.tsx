import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type categoria, listcategoriasApi } from "../api/categoria.api";
import { type pelicula, listpeliculasAdminApi, createpeliculaApi, updatepeliculaApi, deletepeliculaApi } from "../api/pelicula.api";

export default function AdminpeliculasPage() {
  const [items, setItems] = useState<pelicula[]>([]);
  const [categorias, setcategorias] = useState<categoria[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [categoria, setcategoria] = useState<number>(0);
  const [Categoria, setCategoria] = useState("");
  const [anio, setAnio] = useState(2020);
  const [nombre, setnombre] = useState("");
  const [color, setColor] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listpeliculasAdminApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar pelicula. ¿Login? ¿Token admin?");
    }
  };

  const loadcategorias = async () => {
    try {
      const data = await listcategoriasApi();
      setcategorias(data.results); // DRF paginado
      if (!categoria && data.results.length > 0) setcategoria(data.results[0].id);
    } catch {
      // si falla, no bloquea la pantalla
    }
  };

  useEffect(() => { load(); loadcategorias(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!categoria) return setError("Seleccione una categoria");
      if (!Categoria.trim() || !nombre.trim()) return setError("Categoria y nombre son requeridos");

      const payload = {
        categoria: Number(categoria),
        Categoria: Categoria.trim(),
        anio: Number(anio),
        nombre: nombre.trim(),
        color: color.trim(),
      };

      if (editId) await updatepeliculaApi(editId, payload);
      else await createpeliculaApi(payload as any);

      setEditId(null);
      setCategoria("");
      setnombre("");
      setColor("");
      await load();
    } catch {
      setError("No se pudo guardar vehículo. ¿Token admin?");
    }
  };

  const startEdit = (v: pelicula) => {
    setEditId(v.id);
    setcategoria(v.categoria);
    setCategoria(v.Categoria);
    setAnio(v.anio);
    setnombre(v.nombre);
    setColor(v.color || "");
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deletepeliculaApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar vehículo. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin pelicula (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>

            <FormControl sx={{ width: 260 }}>
              <InputLabel id="categoria-label">categoria</InputLabel>
              <Select
                labelId="categoria-label"
                label="categoria"
                value={categoria}
                onChange={(e) => setcategoria(Number(e.target.value))}
              >
                {categorias.map((m) => (
                  <MenuItem key={m.id} value={m.id}>
                    {m.nombre} (#{m.id})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField label="Categoria" value={Categoria} onChange={(e) => setCategoria(e.target.value)} fullWidth />
            <TextField label="Año" type="number" value={anio} onChange={(e) => setAnio(Number(e.target.value))} sx={{ width: 160 }} />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField label="nombre" value={nombre} onChange={(e) => setnombre(e.target.value)} sx={{ width: 220 }} />
            <TextField label="Color" value={color} onChange={(e) => setColor(e.target.value)} sx={{ width: 220 }} />

            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setCategoria(""); setnombre(""); setColor(""); }}>Limpiar</Button>
            <Button variant="outlined" onClick={() => { load(); loadcategorias(); }}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>categoria</TableCell>
              <TableCell>Categoria</TableCell>
              <TableCell>Año</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell>Color</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.id}</TableCell>
                <TableCell>{v.categoria_nombre ?? v.categoria}</TableCell>
                <TableCell>{v.Categoria}</TableCell>
                <TableCell>{v.anio}</TableCell>
                <TableCell>{v.nombre}</TableCell>
                <TableCell>{v.color || "-"}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(v)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(v.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}