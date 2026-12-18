# VORTEX STRIKE — Proyecto Web (GitHub + Vercel)

Estructura oficial lista para subir directo a **GitHub** y desplegar en **Vercel**:

```
vortex_strike/
├── index.html          # Juego completo + Vortex Studio (F9)
├── script.js           # Molde oficial del personaje (2.02 m) y rutas de assets
├── vercel.json         # Configuracion estatica para Vercel
├── .gitignore
└── assets/
    ├── models/         # Modelos reales .glb / .gltf (con o sin animaciones)
    ├── textures/       # Texturas .png / .jpg para mapas y personaje
    ├── gifs/           # GIFs animados para marcos de Tienda / HUD
    ├── ui/             # Fondos de pantalla de carga y lobby
    └── maps/           # Archivos mapa_*.json exportados desde Vortex Studio (F9)
```

## Los 5 Mapas Base
1. **Distrito Cero** (`distrito_cero`)
2. **Puerto Industrial** (`puerto_industrial`)
3. **Base Ártica** (`base_artica`)
4. **Desierto Rojo** (`desierto_rojo`)
5. **Fortaleza Nocturna** (`fortaleza_nocturna`)

## Como desplegar en Vercel
1. Sube esta carpeta completa a un repositorio en GitHub.
2. En **Vercel**, pulsa **Add New Project** y selecciona tu repositorio.
3. Framework Preset: **Other** (sitio estatico), Output Directory: `./`.
4. Pulsa **Deploy**. Todos tus archivos en `assets/` se veran en linea al instante.
