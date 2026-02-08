# 🌤️ WeatherHub - Aplicación del Clima en Tiempo Real

Una aplicación web moderna, intuitiva y completamente responsive para consultar el clima actual de cualquier ciudad del mundo. Desarrollada con JavaScript puro y diseño profesional, WeatherHub te permite conocer las condiciones meteorológicas al instante mediante búsqueda manual o detección automática de ubicación.

![WeatherHub](https://img.shields.io/badge/version-1.0.0-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🌐 Demo en Vivo

[Ver WeatherHub en Acción](https://programmer0714.github.io/WeatherHub)

---

## 📖 Descripción del Proyecto

**WeatherHub** es una aplicación web del clima que combina funcionalidad, diseño moderno y experiencia de usuario excepcional. El proyecto demuestra habilidades en desarrollo frontend, consumo de APIs REST, manipulación del DOM y diseño responsive.

### 🎯 Objetivo del Proyecto

Crear una herramienta práctica y visualmente atractiva que permita a los usuarios consultar información meteorológica de manera rápida y eficiente, mientras demuestra competencias técnicas en desarrollo web frontend.

### 💼 Valor Profesional

Este proyecto forma parte de mi portfolio de desarrollo web y evidencia:
- Manejo de APIs externas y datos asíncronos
- Implementación de geolocalización HTML5
- Diseño responsive mobile-first
- Buenas prácticas de código limpio
- Manejo de estados y errores
- Experiencia de usuario (UX) optimizada

---

## ✨ Características Principales

### 🔍 Funcionalidades Core

- **📍 Geolocalización Automática**: Detecta tu ubicación actual con un solo clic usando la API de Geolocation
- **🌍 Búsqueda Global**: Consulta el clima de más de 200,000 ciudades en todo el mundo
- **🌡️ Conversión de Unidades**: Alterna instantáneamente entre Celsius y Fahrenheit
- **⚡ Datos en Tiempo Real**: Información meteorológica actualizada al segundo vía OpenWeatherMap API

### 🎨 Experiencia de Usuario

- **🌓 Modo Claro/Oscuro**: Tema adaptable que reduce la fatiga visual y se ajusta a tus preferencias
- **📱 100% Responsive**: Diseño fluido optimizado para móviles, tablets y desktop
- **💾 Memoria Local**: Recuerda tu última búsqueda y preferencia de tema usando LocalStorage
- **🎭 Animaciones Suaves**: Transiciones y efectos visuales que mejoran la experiencia
- **🖼️ Iconos Personalizados**: Imágenes customizadas para una identidad visual única

### 📊 Información Meteorológica

- ☀️ **Temperatura Actual**: Con precisión de grados
- 🌡️ **Sensación Térmica**: Temperatura percibida considerando humedad y viento
- 🌤️ **Condiciones Climáticas**: Descripción detallada del estado del tiempo
- 💧 **Humedad Relativa**: Porcentaje de humedad en el aire
- 💨 **Velocidad del Viento**: En kilómetros por hora
- 🌡️ **Presión Atmosférica**: En hectopascales (hPa)
- 👁️ **Visibilidad**: Distancia de visibilidad en kilómetros
- 🏳️ **Ubicación Completa**: Ciudad y código de país

---

## 🛠️ Tecnologías Utilizadas

### Frontend Core
- **HTML5**: Estructura semántica y accesible
  - Canvas para elementos gráficos
  - Geolocation API para ubicación
  - LocalStorage para persistencia de datos
  
- **CSS3**: Diseño moderno y responsive
  - Variables CSS (Custom Properties) para tematización
  - Flexbox y Grid para layouts adaptables
  - Media Queries para diseño responsive
  - Animaciones y transiciones CSS
  - Gradientes y efectos visuales avanzados

- **JavaScript (ES6+)**: Lógica y funcionalidad
  - Async/Await para operaciones asíncronas
  - Fetch API para peticiones HTTP
  - Manipulación del DOM
  - Event Listeners y manejo de eventos
  - LocalStorage API
  - Geolocation API
  - Manejo de errores con try/catch

### APIs y Servicios
- **OpenWeatherMap API**: Datos meteorológicos en tiempo real
  - Current Weather Data endpoint
  - Coordinates-based queries
  - Icon sets para condiciones climáticas

### Herramientas de Desarrollo
- **Git**: Control de versiones
- **GitHub**: Repositorio y hosting
- **GitHub Pages**: Deployment y hosting gratuito
- **VS Code**: Editor de código
- **Chrome DevTools**: Debugging y testing

---

## 🏗️ Arquitectura del Proyecto

### Estructura de Archivos

```
WeatherHub/
│
├── assets/                    # Recursos estáticos
│   └── Imagenes/             # Imágenes e iconos
│       ├── alfiler.png       # Icono de ubicación
│       └── lupa.png          # Icono de búsqueda
│
├── index.html                # Estructura HTML principal
├── style.css                 # Estilos y tematización
├── script.js                 # Lógica de la aplicación
├── README.md                 # Documentación del proyecto
└── .gitignore               # Archivos ignorados por Git
```

### Componentes Principales

1. **Header**: Título y toggle de tema
2. **Search Box**: Búsqueda manual y botón de geolocalización
3. **Weather Card**: Tarjeta con información meteorológica
4. **Error Handler**: Sistema de mensajes de error
5. **Loader**: Indicador de carga durante peticiones

---

## 📋 Requisitos Previos

Antes de instalar y ejecutar el proyecto:

### Software Necesario
- **Navegador moderno** (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **Git** (opcional, para clonar el repositorio)
- **Editor de código** (VS Code recomendado, pero no obligatorio)

### Cuenta y API Key
- Cuenta gratuita en [OpenWeatherMap](https://openweathermap.org/api)
- API Key activa (gratuita, límite de 1,000 llamadas/día)

---

## 🔧 Instalación

### Método 1: Clonar el Repositorio (Recomendado)

```bash
# 1. Clonar el repositorio
git clone https://github.com/programmer0714/WeatherHub.git

# 2. Navegar a la carpeta del proyecto
cd WeatherHub

# 3. Abrir en tu editor (opcional)
code .
```

### Método 2: Descargar ZIP

1. Haz clic en el botón **"Code"** en GitHub
2. Selecciona **"Download ZIP"**
3. Extrae el archivo en tu computadora
4. Navega a la carpeta extraída

---

## 🔑 Configuración de la API Key

### Paso 1: Obtener tu API Key

1. Ve a [OpenWeatherMap API](https://openweathermap.org/api)
2. Crea una cuenta gratuita
3. Verifica tu correo electrónico
4. Inicia sesión y ve a tu perfil → **"API Keys"**
5. Copia tu API Key (ejemplo: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

**⏰ Nota**: La API Key puede tardar 5-10 minutos en activarse después de crearla.

### Paso 2: Configurar en el Proyecto

1. Abre el archivo `script.js` en tu editor
2. Localiza la **línea 6**:
   ```javascript
   const API_KEY = 'TU_API_KEY_AQUI';
   ```
3. Reemplaza `TU_API_KEY_AQUI` con tu API Key real:
   ```javascript
   const API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
   ```
4. Guarda el archivo

---

## 🚀 Uso de la Aplicación

### Ejecutar Localmente

**Opción 1: Doble clic**
- Abre el archivo `index.html` con doble clic

**Opción 2: Live Server (Recomendado para desarrollo)**
1. Instala la extensión "Live Server" en VS Code
2. Clic derecho en `index.html` → **"Open with Live Server"**
3. Se abrirá automáticamente en `http://localhost:5500`

### Funcionalidades Disponibles

#### 1️⃣ Detección Automática de Ubicación
1. Haz clic en el botón **📍** (morado) en la parte superior izquierda
2. Permite el acceso a tu ubicación cuando el navegador lo solicite
3. La aplicación mostrará automáticamente el clima de tu ubicación actual

#### 2️⃣ Búsqueda Manual de Ciudad
1. Escribe el nombre de una ciudad en el campo de búsqueda
2. Presiona **Enter** o haz clic en el botón **🔍** (azul)
3. Ejemplos: "Lima", "Tokyo", "New York", "Paris", "London"

#### 3️⃣ Conversión de Temperatura
- Haz clic en el botón **°C** para ver en Celsius
- Haz clic en el botón **°F** para ver en Fahrenheit
- La conversión es instantánea

#### 4️⃣ Cambio de Tema
- Haz clic en el botón **☀️/🌙** (superior derecha) para alternar entre modo claro y oscuro
- Tu preferencia se guarda automáticamente

---

## 🌐 Deployment en GitHub Pages

### Configuración de GitHub Pages

1. Ve a tu repositorio en GitHub
2. Haz clic en **"Settings"** (Configuración)
3. En el menú lateral, busca **"Pages"**
4. En **"Source"**, selecciona:
   - Branch: **`main`**
   - Folder: **`/ (root)`**
5. Haz clic en **"Save"**
6. Espera 2-3 minutos para que GitHub procese el deploy

### URL de tu Aplicación

Tu aplicación estará disponible en:
```
https://programmer0714.github.io/WeatherHub
```

---

## 🎨 Personalización

### Cambiar Colores del Tema

Edita las variables CSS en `style.css` (líneas 5-39):

**Tema Claro:**
```css
:root {
    --accent: #4299e1;        /* Color principal (azul) */
    --accent-hover: #3182ce;  /* Color hover */
    --bg-primary: #f0f4f8;    /* Fondo principal */
    --bg-card: #ffffff;       /* Fondo de tarjetas */
    /* ... más variables ... */
}
```

**Tema Oscuro:**
```css
[data-theme="dark"] {
    --accent: #63b3ed;
    --bg-primary: #1a202c;
    /* ... más variables ... */
}
```

### Agregar Más Funcionalidades

Ideas para expandir el proyecto:

- **📅 Pronóstico extendido**: Clima de los próximos 5-7 días
- **🌍 Mapa interactivo**: Visualización del clima en mapa
- **⭐ Ciudades favoritas**: Guardar y acceder rápidamente a ubicaciones frecuentes
- **📊 Gráficos**: Visualización de datos con Chart.js
- **🔔 Notificaciones**: Alertas de cambios climáticos importantes
- **🌐 Internacionalización**: Soporte para múltiples idiomas
- **📱 PWA**: Convertir en Progressive Web App instalable
- **🌈 Calidad del aire**: Integrar datos de contaminación atmosférica

---

## 🐛 Solución de Problemas

### La aplicación no muestra datos

**Posibles causas y soluciones:**

1. **API Key no configurada o inválida**
   - ✅ Verifica que pegaste correctamente tu API Key en `script.js` línea 6
   - ✅ Asegúrate de que no haya espacios adicionales
   - ✅ Confirma que la API Key esté activa (espera 10 minutos desde la creación)

2. **Sin conexión a Internet**
   - ✅ Verifica tu conexión a Internet
   - ✅ Intenta recargar la página

3. **Error en la consola del navegador**
   - ✅ Presiona F12 para abrir DevTools
   - ✅ Ve a la pestaña "Console"
   - ✅ Lee el mensaje de error específico

### Error: Ciudad no encontrada

**Soluciones:**
- Verifica la ortografía del nombre de la ciudad
- Prueba escribir el nombre en inglés (ej: "London" en vez de "Londres")
- Algunas ciudades muy pequeñas pueden no estar en la base de datos
- Intenta agregar el nombre del país (ej: "Paris, France")

### El botón de ubicación no funciona

**Posibles causas:**

1. **Permisos bloqueados**
   - ✅ Haz clic en el ícono 🔒 en la barra de direcciones
   - ✅ Cambia los permisos de ubicación a "Permitir"
   - ✅ Recarga la página

2. **Geolocalización no soportada**
   - ✅ Usa un navegador moderno (Chrome, Firefox, Edge, Safari)
   - ✅ Verifica que estés en una conexión HTTPS o localhost

3. **Ubicación desactivada en el dispositivo**
   - ✅ Activa los servicios de ubicación en tu sistema operativo

### Las imágenes no se cargan en GitHub Pages

**Solución:**
- Verifica que las imágenes estén en la carpeta `assets/Imagenes/`
- Confirma que las rutas en el HTML sean relativas: `assets/Imagenes/alfiler.png`
- Revisa que los nombres de archivo coincidan exactamente (mayúsculas/minúsculas)

### Límite de API excedido

**Causa:** Has superado las 1,000 llamadas diarias del plan gratuito

**Soluciones:**
- Espera hasta el día siguiente (se resetea cada 24 horas)
- Considera actualizar a un plan de pago si necesitas más llamadas
- Implementa un sistema de caché para reducir llamadas repetidas

---

## 📚 Documentación Técnica

### Flujo de la Aplicación

```
Usuario interactúa con UI
        ↓
Event Listener captura acción
        ↓
JavaScript valida entrada
        ↓
Muestra loader
        ↓
Fetch API hace petición HTTP a OpenWeatherMap
        ↓
API responde con datos JSON
        ↓
JavaScript procesa y parsea datos
        ↓
DOM se actualiza con nueva información
        ↓
Se muestra Weather Card
        ↓
LocalStorage guarda última búsqueda
```

### Endpoints de la API Utilizados

**1. Weather by City Name:**
```javascript
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric&lang=es
```

**2. Weather by Coordinates:**
```javascript
https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY}&units=metric&lang=es
```

**Parámetros:**
- `q`: Nombre de la ciudad
- `lat`: Latitud
- `lon`: Longitud
- `appid`: Tu API Key
- `units=metric`: Temperatura en Celsius
- `lang=es`: Respuestas en español

### Estructura de Respuesta de la API

```json
{
  "name": "Lima",
  "sys": {
    "country": "PE"
  },
  "main": {
    "temp": 22.5,
    "feels_like": 23.1,
    "humidity": 65,
    "pressure": 1013
  },
  "weather": [
    {
      "description": "cielo claro",
      "icon": "01d"
    }
  ],
  "wind": {
    "speed": 5.2
  },
  "visibility": 10000
}
```

---

## 🤝 Contribuciones

Este es un proyecto personal de portfolio. Sin embargo, si encuentras bugs o tienes sugerencias:

1. Abre un [Issue](https://github.com/programmer0714/WeatherHub/issues) describiendo el problema o sugerencia
2. Incluye capturas de pantalla si es posible
3. Describe los pasos para reproducir el bug

---

## 🙏 Agradecimientos

- **OpenWeatherMap** por proporcionar una API gratuita y confiable
- La comunidad de desarrolladores por compartir conocimiento y mejores prácticas
- Inspiración de diseño de aplicaciones meteorológicas modernas

---

## 👤 Autor

**Orlando Camara**

- GitHub: [@programmer0714](https://github.com/programmer0714)
- Portfolio: WeatherHub y otros proyectos en mi perfil de GitHub

---

## 📈 Estado del Proyecto

🟢 **Activo** - Proyecto completo y funcional

**Última actualización:** Febrero 2026

---

⭐ **Si este proyecto te fue útil o te ayudó a aprender, considera darle una estrella en GitHub. ¡Gracias!**

**Desarrollado con ❤️ y ☕ por Orlando Camara**
