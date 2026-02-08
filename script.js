// ============================================
// CONFIGURACIÓN DE LA API
// ============================================

// ⚠️ IMPORTANTE: Reemplaza 'TU_API_KEY_AQUI' con tu API key de OpenWeatherMap
const API_KEY = '38859e6354cf04f4e032f884618ef400';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// ============================================
// ELEMENTOS DEL DOM
// ============================================

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const themeToggle = document.getElementById('themeToggle');
const weatherCard = document.getElementById('weatherCard');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('errorMessage');

// Elementos de la tarjeta del clima
const cityName = document.getElementById('cityName');
const country = document.getElementById('country');
const weatherIcon = document.getElementById('weatherIcon');
const temp = document.getElementById('temp');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const updateTime = document.getElementById('updateTime');

// Botones de temperatura
const celsiusBtn = document.getElementById('celsiusBtn');
const fahrenheitBtn = document.getElementById('fahrenheitBtn');

// ============================================
// VARIABLES GLOBALES
// ============================================

let currentWeatherData = null;
let isCelsius = true;

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Cargar tema guardado
    loadTheme();
    
    // Cargar última ciudad buscada
    loadLastCity();
});

// ============================================
// EVENT LISTENERS
// ============================================

searchBtn.addEventListener('click', searchWeather);

locationBtn.addEventListener('click', getLocationWeather);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

themeToggle.addEventListener('click', toggleTheme);

celsiusBtn.addEventListener('click', () => {
    if (!isCelsius) {
        isCelsius = true;
        updateTemperatureDisplay();
        updateTempButtons();
    }
});

fahrenheitBtn.addEventListener('click', () => {
    if (isCelsius) {
        isCelsius = false;
        updateTemperatureDisplay();
        updateTempButtons();
    }
});

// ============================================
// FUNCIÓN PRINCIPAL: BUSCAR CLIMA
// ============================================

async function searchWeather() {
    const city = cityInput.value.trim();
    
    // Validar entrada
    if (city === '') {
        showError('Por favor, ingresa el nombre de una ciudad');
        return;
    }
    
    // Mostrar loader
    showLoader();
    hideError();
    hideWeatherCard();
    
    try {
        const data = await fetchWeatherData(city);
        currentWeatherData = data;
        displayWeatherData(data);
        saveLastCity(city);
    } catch (error) {
        showError(error.message);
    } finally {
        hideLoader();
    }
}

// ============================================
// OBTENER CLIMA POR GEOLOCALIZACIÓN
// ============================================

async function getLocationWeather() {
    // Verificar si el navegador soporta geolocalización
    if (!navigator.geolocation) {
        showError('Tu navegador no soporta geolocalización');
        return;
    }
    
    // Mostrar loader
    showLoader();
    hideError();
    hideWeatherCard();
    
    // Agregar animación al botón
    locationBtn.classList.add('loading');
    
    // Obtener posición
    navigator.geolocation.getCurrentPosition(
        // Éxito: se obtuvo la ubicación
        async (position) => {
            try {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                
                const data = await fetchWeatherByCoords(lat, lon);
                currentWeatherData = data;
                displayWeatherData(data);
                
                // Actualizar el input con el nombre de la ciudad
                cityInput.value = data.name;
                saveLastCity(data.name);
                
            } catch (error) {
                showError(error.message);
            } finally {
                hideLoader();
                locationBtn.classList.remove('loading');
            }
        },
        // Error: no se pudo obtener la ubicación
        (error) => {
            hideLoader();
            locationBtn.classList.remove('loading');
            
            let errorMessage = 'No se pudo obtener tu ubicación';
            
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = 'Debes permitir el acceso a tu ubicación';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = 'Información de ubicación no disponible';
                    break;
                case error.TIMEOUT:
                    errorMessage = 'Tiempo de espera agotado para obtener ubicación';
                    break;
            }
            
            showError(errorMessage);
        },
        // Opciones
        {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
        }
    );
}

// ============================================
// OBTENER DATOS POR COORDENADAS
// ============================================

async function fetchWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(
            `${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`
        );
        
        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Error de API: Verifica tu API Key en el archivo script.js');
            } else {
                throw new Error('Error al obtener los datos del clima. Intenta nuevamente.');
            }
        }
        
        const data = await response.json();
        return data;
        
    } catch (error) {
        if (error.message.includes('Failed to fetch')) {
            throw new Error('No se pudo conectar con el servidor. Verifica tu conexión a Internet.');
        }
        throw error;
    }
}

// ============================================
// OBTENER DATOS DE LA API
// ============================================

async function fetchWeatherData(city) {
    try {
        const response = await fetch(
            `${API_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=es`
        );
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Ciudad no encontrada. Verifica el nombre e intenta nuevamente.');
            } else if (response.status === 401) {
                throw new Error('Error de API: Verifica tu API Key en el archivo script.js');
            } else {
                throw new Error('Error al obtener los datos del clima. Intenta nuevamente.');
            }
        }
        
        const data = await response.json();
        return data;
        
    } catch (error) {
        if (error.message.includes('Failed to fetch')) {
            throw new Error('No se pudo conectar con el servidor. Verifica tu conexión a Internet.');
        }
        throw error;
    }
}

// ============================================
// MOSTRAR DATOS DEL CLIMA
// ============================================

function displayWeatherData(data) {
    // Ubicación
    cityName.textContent = data.name;
    country.textContent = data.sys.country;
    
    // Icono del clima
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    weatherIcon.alt = data.weather[0].description;
    
    // Descripción
    description.textContent = data.weather[0].description;
    
    // Temperatura (se actualiza según el botón activo)
    updateTemperatureDisplay();
    
    // Detalles
    humidity.textContent = `${data.main.humidity}%`;
    wind.textContent = `${data.wind.speed} km/h`;
    pressure.textContent = `${data.main.pressure} hPa`;
    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    
    // Hora de actualización
    const now = new Date();
    updateTime.textContent = now.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    // Mostrar tarjeta
    showWeatherCard();
}

// ============================================
// ACTUALIZAR DISPLAY DE TEMPERATURA
// ============================================

function updateTemperatureDisplay() {
    if (!currentWeatherData) return;
    
    const tempCelsius = currentWeatherData.main.temp;
    const feelsLikeCelsius = currentWeatherData.main.feels_like;
    
    if (isCelsius) {
        temp.textContent = `${Math.round(tempCelsius)}°`;
        feelsLike.textContent = `Sensación térmica: ${Math.round(feelsLikeCelsius)}°C`;
    } else {
        const tempFahrenheit = celsiusToFahrenheit(tempCelsius);
        const feelsLikeFahrenheit = celsiusToFahrenheit(feelsLikeCelsius);
        temp.textContent = `${Math.round(tempFahrenheit)}°`;
        feelsLike.textContent = `Sensación térmica: ${Math.round(feelsLikeFahrenheit)}°F`;
    }
}

// ============================================
// CONVERSIÓN DE TEMPERATURA
// ============================================

function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function updateTempButtons() {
    if (isCelsius) {
        celsiusBtn.classList.add('active');
        fahrenheitBtn.classList.remove('active');
    } else {
        fahrenheitBtn.classList.add('active');
        celsiusBtn.classList.remove('active');
    }
}

// ============================================
// TOGGLE TEMA CLARO/OSCURO
// ============================================

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

// ============================================
// GUARDAR Y CARGAR ÚLTIMA CIUDAD
// ============================================

function saveLastCity(city) {
    localStorage.setItem('lastCity', city);
}

function loadLastCity() {
    const lastCity = localStorage.getItem('lastCity');
    if (lastCity) {
        cityInput.value = lastCity;
        // Opcional: buscar automáticamente la última ciudad
        // searchWeather();
    }
}

// ============================================
// UI HELPERS: MOSTRAR/OCULTAR ELEMENTOS
// ============================================

function showLoader() {
    loader.classList.add('show');
}

function hideLoader() {
    loader.classList.remove('show');
}

function showWeatherCard() {
    weatherCard.classList.add('show');
}

function hideWeatherCard() {
    weatherCard.classList.remove('show');
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        hideError();
    }, 5000);
}

function hideError() {
    errorMessage.classList.remove('show');
}

// ============================================
// INFORMACIÓN ADICIONAL PARA DESARROLLADORES
// ============================================

console.log('%c🌤️ Clima App - Información para desarrolladores', 'color: #4299e1; font-size: 16px; font-weight: bold;');
console.log('%c📝 Para que la app funcione correctamente:', 'color: #2d3748; font-size: 14px;');
console.log('%c1. Obtén tu API Key gratuita en: https://openweathermap.org/api', 'color: #4a5568; font-size: 12px;');
console.log('%c2. Reemplaza "TU_API_KEY_AQUI" en la línea 6 de script.js con tu API Key', 'color: #4a5568; font-size: 12px;');
console.log('%c3. Guarda el archivo y recarga la página', 'color: #4a5568; font-size: 12px;');
console.log('%c✨ ¡Listo! Tu app del clima estará funcionando.', 'color: #38a169; font-size: 14px; font-weight: bold;');
