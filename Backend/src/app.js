import express from 'express';
import cors from 'cors';
import axios from 'axios';


const app = express();


app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log("Petición recibida:", req.method, req.url);
  next();
});

// Endpoint que consulta la API de AEMET por ID municipio
app.get('/api/tiempo/municipio/:id', async (req, res, next) => {

  try {
    const { id } = req.params;

    const key = process.env.AEMET_API_KEY;

    const url1 =
      `https://opendata.aemet.es/opendata/api/prediccion/especifica/municipio/diaria/${id}?api_key=${key}`;

    const { data: data1 } = await axios.get(url1);

    if (data1.estado !== 200 && data1.estado !== '200') {

      return res.status(400).json({ error: data1.descripcion });
    }

    const { data: data2 } = await axios.get(data1.datos);

    const ciudad = Array.isArray(data2) ? data2[0] : data2;

    const pred = ciudad.prediccion.dia[0];

    // Estado del cielo: primer tramo con descripción no vacía
    const cieloItem = pred.estadoCielo?.find(e => e.descripcion && e.descripcion.trim() !== '');
    const cielo = cieloItem ? cieloItem.descripcion : 'Sin datos del cielo';

    // Probabilidad de precipitación: primer tramo con value definido
    const precipItem = pred.probPrecipitacion?.find(e => e.value !== undefined && e.value !== null);
    const precip = (precipItem?.value ?? 0) + '%';

    // Viento: primer tramo con velocidad y dirección
    const vientoItem = pred.viento?.find(e => e.velocidad !== undefined && e.direccion);
    const viento = vientoItem
      ? `${vientoItem.velocidad} km/h de ${vientoItem.direccion}`
      : 'Sin datos de viento';


    res.json({
      nombre: ciudad.nombre,
      fecha: pred.fecha,
      tempMax: pred.temperatura.maxima,
      tempMin: pred.temperatura.minima,
      cielo,
      precip,
      viento
    });

  } catch (error) {
    console.error("ERROR REAL:", error);
    next(error);
  }
});

// Middleware para rutas no encontradas y errores
app.use((req, res) => {
  res.status(404).json({
    mensaje: 'No encontrado.'
  });
});

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Error en el servidor, pruébalo más adelante.'
  });
});

export default app;
