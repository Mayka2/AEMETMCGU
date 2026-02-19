import express from 'express';
import cors from 'cors';

import indexRoutes from './routes/index.routes.js';
import parametroRoutes from './routes/parametro.routes.js';
import dinamicoRoutes from './routes/dinamico.routes.js';
import envioRoutes from './routes/envio.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log("Petición recibida:", req.method, req.url);
  next();
});

app.get('/api/tiempo/municipio/:id', async (req, res, next) => {
  console.log(">>> ENTRANDO EN LA RUTA DEL TIEMPO <<<");
  try {
    const { id } = req.params;
    console.log("ID recibido:", id);
    return res.json({ ok: true, id });
  } catch (error) {
    console.error("ERROR REAL:", error);
    next(error);
  }
});

app.use('/', indexRoutes);
app.use('/', parametroRoutes);
app.use('/', dinamicoRoutes);
app.use('/', envioRoutes);

app.use((req, res) => {
  res.status(404).json({ mensaje: 'No encontrado.' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error en el servidor, pruébalo más adelante.' });
});

export default app;
