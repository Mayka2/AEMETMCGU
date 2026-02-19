# Aplicación Meteorológica con React y AEMET

Aplicación web que permite consultar la predicción meteorológica diaria de municipios de España utilizando la API oficial de **AEMET OpenData**.  
Proyecto desarrollado en el módulo **DWEC (2º DAW)**.

## Tecnologías utilizadas

- Frontend: React (componentes funcionales + hooks), HTML5, CSS3, react-icons
- Backend: Node.js, Express.js, Axios
- API externa: AEMET OpenData
- Control de versiones: Git

La arquitectura sigue el patrón **cliente–servidor desacoplado**: el frontend React nunca llama directamente a AEMET, sino que todas las peticiones pasan por el backend Express.

---

## Estructura del proyecto

```text
raiz-del-proyecto/
├── backend/        # Código del servidor Node + Express
│   ├── src/app.js
│   ├── server.js
│   └── .env        # Clave de AEMET (NO subir a GitHub)
└── frontend/       # Aplicación React
    ├── src/App.js
    ├── src/components/Buscador.jsx
    ├── src/components/TarjetaTiempo.jsx
    └── src/App.css
```
## Requisitos previos

- Node.js y npm instalados en el sistema.
- Cuenta en **AEMET OpenData** y clave API válida.
- Clave configurada en el archivo `.env` del backend con la variable `AEMET_API_KEY`.

## Puesta en marcha

1. Clonar el repositorio:
   ```bash
   git clone <URL_DE_TU_REPO>
   cd raiz-del-proyecto
   ```
2. Instalar y arrancar el backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Instalar y arrancar el frontend
   ```bash
    cd frontend
    npm install
    npm start
    ```
4. Abrir el navegador en http://localhost:3000


## Uso de la aplicación

- Escribe el ID de un municipio en el cuadro de búsqueda.
- Pulsa el botón de búsqueda.
- El Backend consulta la API de AEMET con ese ID y obtiene la predicción diaria.
- En la interfaz, se muestra una tarjeta con temperaturas, estado del cielo e iconos correspondientes.

## Códigos oficiales de municipio

La aplicación utiliza los códigos oficiales de municipio (códigos INE) como identificador en las peticiones a la API de AEMET.

Para consultar el código de cualquier municipio se puede usar : https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&menu=ultiDatos&idp=1254734710990

Ejemplo: el código del municipio de Murcia es 30030.