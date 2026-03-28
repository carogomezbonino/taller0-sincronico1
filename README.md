# Mapa de Sitio Offline - Módulo 0 EVA
## Comunidades Virtuales de Aprendizaje

### 📋 Descripción

Este es un **mapa de sitio web completamente offline** para el **Módulo 0: Comunidades Virtuales de Aprendizaje** de la Especialización EVA. Diseñado con una estética pedagógica, lúdica y narrativa, incluye todas las secciones del taller con espacios emergentes (modales) para explorar metáforas y explicaciones detalladas.

### 🎯 Características Principales

✨ **Diseño Responsivo**: Funciona perfectamente en desktop, tablet y móvil
🎨 **Paleta de Colores Pedagógica**: Colores cálidos y motivadores
📱 **Menú Sticky**: Navegación fija para acceso rápido a todas las secciones
🔍 **Modales Interactivos**: Ventanas emergentes con información detallada
🎮 **Animaciones Suaves**: Transiciones y efectos visuales sutiles
♿ **Accesible**: Diseño pensado en inclusión y accesibilidad
📦 **100% Offline**: No requiere conexión a internet

### 📁 Estructura de Carpetas

```
mapa-sitio-eva/
├── index.html              # Página principal (todo el contenido)
├── css/
│   └── styles.css         # Estilos principales
├── js/
│   └── script.js          # Funcionalidades interactivas
├── images/                # Todas las imágenes del sitio
│   ├── m0logo.png
│   ├── 1.png - 10.png     # Insignias y badges del módulo
│   ├── Telegram_2019_Logo.svg.png
│   ├── jade-rivera-three-removebg-preview.png
│   └── ginoataucusi.png
└── README.md              # Este archivo

```

### 🚀 Cómo Usar

#### Opción 1: Abrir directamente en el navegador
1. Extrae el archivo ZIP
2. Haz doble clic en `index.html`
3. Se abrirá en tu navegador predeterminado

#### Opción 2: Usar un servidor local (recomendado)

**Con Python 3:**
```bash
cd mapa-sitio-eva
python3 -m http.server 8000
# Luego abre http://localhost:8000 en tu navegador
```

**Con Node.js (http-server):**
```bash
cd mapa-sitio-eva
npx http-server
# Luego abre http://localhost:8080 en tu navegador
```

**Con Live Server (VS Code):**
1. Abre la carpeta en VS Code
2. Instala la extensión "Live Server"
3. Haz clic derecho en `index.html` → "Open with Live Server"

### 📖 Secciones Incluidas

1. **Hero / Portada**: Presentación del taller con CTAs principales
2. **¿Por qué es Taller y no solo Módulo?**: Explicación pedagógica con modales
3. **Cronograma**: Línea de tiempo visual del trayecto
4. **De Dónde Venimos**: Actividad inicial del Padlet
5. **Diagnóstico Inicial**: Importancia del diagnóstico en educación
6. **La Lógica de Gamificación**: Elementos, dinámicas y características
7. **La Comunidad se Expande**: Información sobre el grupo de Telegram
8. **La Cocina del Aula**: Estructura pedagógica y metáforas
9. **Recursos y Enlaces**: Acceso a todos los recursos externos

### 🎓 Modales Interactivos

El sitio incluye **9 modales emergentes** con información detallada:

- 📚 **Modal Módulo**: Etimología y características
- 🔧 **Modal Taller**: Etimología y características
- 🎯 **Modal Diagnóstico**: Proceso y propósito
- 🎯 **Modal Elementos**: Puntos, insignias, niveles
- ⚡ **Modal Dinámicas**: Competencia, colaboración, exploración
- 🗺️ **Modal Narrativa**: Metáforas del viaje
- 🎮 **Modal Características**: Motivación, feedback, progresión
- 🏗️ **Modal Estructura**: Pilares pedagógicos
- 🎨 **Modal Narrativa Cocina**: Metáforas pedagógicas

### 🎨 Paleta de Colores

| Color | Código | Uso |
|-------|--------|-----|
| Verde Pleno | #70b6ab | Elementos principales |
| Verde Sombra | #57bdb9 | Variaciones |
| Naranja Pleno | #e26941 | CTAs y acentos |
| Naranja Sombra | #db8661 | Variaciones |
| Acento | #FF5E3B | Detalles lúdicos |
| Azul | #0c8caa | Títulos y énfasis |

### 💻 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsive y animaciones
- **JavaScript Vanilla**: Interactividad sin dependencias
- **Sin frameworks pesados**: Rendimiento optimizado

### 📱 Compatibilidad

- ✅ Chrome/Chromium (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Edge (últimas versiones)
- ✅ Navegadores móviles modernos

### 🔧 Personalización

#### Cambiar URLs de enlaces externos

Busca en `index.html` y reemplaza:
- `https://t.me/your-group` → Tu grupo de Telegram
- `https://padlet.com/educatecno/...` → Tu Padlet
- `https://www.jotform.com/...` → Tu formulario JotForm

#### Modificar colores

En `css/styles.css`, busca `:root` y modifica los valores de las variables CSS:

```css
:root {
    --color-verde-pleno: #70b6ab;
    --color-naranja-pleno: #e26941;
    /* ... etc */
}
```

#### Agregar nuevas secciones

1. Agrega el HTML en `index.html`
2. Agrega los estilos en `css/styles.css`
3. Agrega la funcionalidad en `js/script.js` si es necesario

### 🎯 Recomendaciones de Uso

1. **Abre en pantalla completa**: Mejor experiencia visual
2. **Usa en dispositivos modernos**: Para todas las animaciones
3. **Prueba en móvil**: Verifica la experiencia responsiva
4. **Comparte el ZIP**: Todos pueden usarlo offline
5. **Personaliza los enlaces**: Actualiza URLs según necesites

### 📞 Soporte y Mejoras

Este sitio fue diseñado con:
- 💚 Pedagogía centrada en el estudiante
- 🎨 Estética lúdica y cercana
- ♿ Accesibilidad como prioridad
- 📱 Experiencia móvil optimizada

Para sugerencias o mejoras, contacta al equipo pedagógico.

### 📄 Licencia

Diseñado para la Especialización EVA - Comunidades Virtuales de Aprendizaje
Uso educativo permitido y recomendado.

---

**¡Bienvenido a la comunidad! 🌟**

*Iniciando el viaje de nuestra comunidad...*
