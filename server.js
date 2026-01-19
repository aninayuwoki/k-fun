const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware para servir archivos estáticos
app.use(express.static('public'));
app.use('/images', express.static('images'));

// Endpoint para obtener el catálogo
app.get('/api/catalogo', (req, res) => {
  const catalogoPath = path.join(__dirname, 'data', 'catalogo.json');
  fs.readFile(catalogoPath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).json({ error: 'Error al cargar el catálogo' });
      return;
    }
    res.json(JSON.parse(data));
  });
});

// Endpoint para obtener productos de una sección
app.get('/api/productos/:seccion', (req, res) => {
  const seccion = req.params.seccion;
  const catalogoPath = path.join(__dirname, 'data', 'catalogo.json');
  
  fs.readFile(catalogoPath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).json({ error: 'Error al cargar los productos' });
      return;
    }
    
    const catalogo = JSON.parse(data);
    const seccionData = catalogo.secciones.find(s => s.id === seccion);
    
    if (!seccionData) {
      res.status(404).json({ error: 'Sección no encontrada' });
      return;
    }
    
    res.json(seccionData);
  });
});

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🎉 Servidor K-Fun Fiesta corriendo en http://localhost:${PORT}`);
  console.log(`📂 Archivos estáticos servidos desde /public`);
});