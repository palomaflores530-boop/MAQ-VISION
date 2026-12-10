# MAQ-VISION
Plataforma educativa tridimensional para explorar una excavadora hidráulica sobre orugas, identificar componentes y consultar fichas técnicas.

## Alcance
Prototipo académico. El visualizador utiliza geometría 3D genérica construida con React Three Fiber; no representa un modelo de fabricante ni sustituye documentación técnica. Para la versión definitiva, incorporar un modelo GLB/GLTF verificado en `public/models/`.

## Requisitos
- Node.js 20+
- npm

## Instalación
```bash
npm install
npm run dev
```
Abrir la URL local indicada por Vite.

## Compilar
```bash
npm run build
npm run preview
```

## Publicar en GitHub Pages
El workflow `.github/workflows/deploy.yml` compila y publica al hacer push a `main`. En GitHub: Settings → Pages → Build and deployment → GitHub Actions. La URL esperada es https://palomaflores530-boop.github.io/MAQ-VISION/.

## Acceso demostrativo
Usuario: `estudiante@maqvision.cl`
Contraseña: `maqvision-demo`
El acceso es únicamente una simulación local; no es autenticación segura. No usar contraseñas reales.

## Contenido técnico
La información de las fichas es educativa y general. Presiones, caudales, temperaturas, tolerancias y procedimientos específicos deben validarse con documentación del fabricante y del equipo intervenido.
