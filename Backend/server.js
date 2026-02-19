import dotenv from 'dotenv';
dotenv.config();

import app from './src/app.js';
console.log(">>> SERVER.JS REAL:", import.meta.url);
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Backend escuchando en el puerto: ${PORT}`);
});
