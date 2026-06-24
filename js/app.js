
let map = null;
let mapMarker = null;
let capturedPhotoBase64 = null;


const btnLocation = document.getElementById('btn-location');
const locationStatus = document.getElementById('location-status');
const locationCoords = document.getElementById('location-coords');
const btnStartCamera = document.getElementById('btn-start-camera');
const btnCapture = document.getElementById('btn-capture');
const visitForm = document.getElementById('visit-form');

//  INICIALIZACIÓN AL CARGAR LA PÁGINA
document.addEventListener('DOMContentLoaded', async () => {
    
    // Inicializacion del mapa por defecto 
    initLeafletMap(-34.6037, -58.3816, 13); 


    if (typeof getVisitsFromServer === 'function') {
        try {
            const reseñasServidor = await getVisitsFromServer();

            renderVisitsHistory(reseñasServidor);
            console.log("Muro cargado desde MySQL con éxito.");
            return; 
        } catch (error) {
            console.warn("No se pudo conectar al servidor. Cargando respaldo local...");
        }
    }
    
    // 2. Respaldo por Si el servidor falla carga Local Storage
    if (typeof getVisitsLocal === 'function') {
        const visitasLocales = getVisitsLocal();
        renderVisitsHistory(visitasLocales);
    }
});

// Obtener ubicacion geo
btnLocation.addEventListener('click', async () => {
    btnLocation.disabled = true;
    locationStatus.textContent = "Buscando satélites GPS...";
    locationStatus.classList.remove('error-msg');

    try {

        const coords = await getDeviceLocation();
        
   
        document.getElementById('lat').textContent = coords.latitude.toFixed(6);
        document.getElementById('lng').textContent = coords.longitude.toFixed(6);
        document.getElementById('accuracy').textContent = Math.round(coords.accuracy);
        
        locationStatus.textContent = "¡Ubicación obtenida con éxito!";
        locationCoords.classList.remove('hidden');

        // Actualizar el mapa de Leaflet con la posición real
        updateMapPosition(coords.latitude, coords.longitude);

    } catch (error) {
        locationStatus.textContent = error.message;
        locationStatus.classList.add('error-msg');
        locationCoords.classList.add('hidden');
    } finally {
        btnLocation.disabled = false;
    }
});

// Camara
btnStartCamera.addEventListener('click', async () => {
    try {
        // Llamamos a la función de js/camera.js
        await startCamera();
        btnCapture.classList.remove('hidden');
        btnStartCamera.textContent = "Reiniciar Cámara";
    } catch (error) {
        alert(error.message);
    }
});

btnCapture.addEventListener('click', () => {
    // Captura la foto
    capturedPhotoBase64 = takePhoto();
    if (capturedPhotoBase64) {
        btnCapture.classList.add('hidden');
    }
});


//  Envio de form

visitForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    
    const latitud = (typeof currentPosition !== 'undefined' && currentPosition.latitude) ? currentPosition.latitude : 0;
    const longitud = (typeof currentPosition !== 'undefined' && currentPosition.longitude) ? currentPosition.longitude : 0;
    const precision = (typeof currentPosition !== 'undefined' && currentPosition.accuracy) ? currentPosition.accuracy : 0;

    
    const now = new Date();
    const dateTimeStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const selectRating = document.getElementById('rating');
    const starsText = selectRating ? selectRating.options[selectRating.selectedIndex].text : "⭐⭐⭐⭐⭐";

    const newVisit = {
        username: document.getElementById('username').value,
        observation: document.getElementById('observation').value,
        ratingStars: starsText,
        dateTime: dateTimeStr,
        location: {
            latitude: latitud,
            longitude: longitud,
            accuracy: precision
        },
        photo: capturedPhotoBase64 
    };

    try {
        //  Guardado local
        if (typeof saveVisitToLocalStorage === 'function') {
            saveVisitToLocalStorage(newVisit);
            if (typeof renderVisitsHistory === 'function') {
                renderVisitsHistory(); 
            }
        }

        if (typeof sendVisitToServer === 'function') {
            try {
                await sendVisitToServer(newVisit);
                alert("¡Reseña publicada con éxito en la Base de Datos!");
            } catch (apiError) {
                console.warn("Backend desconectado. Guardado solo en LocalStorage.", apiError);
                alert("¡Publicado con éxito! (Guardado localmente en el dispositivo).");
            }
        } else {
            alert("¡Reseña guardada localmente con éxito!");
        }


        visitForm.reset();
        resetFormState();

    } catch (error) {
        console.error("Error crítico al intentar guardar:", error);
        alert("Ocurrió un error inesperado al publicar la reseña.");
    }
});


function initLeafletMap(lat, lng, zoom) {
    if (typeof L !== 'undefined') {
        if (map !== null) {
            map.remove();
        }

        map = L.map('map').setView([lat, lng], zoom);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        mapMarker = L.marker([lat, lng]).addTo(map);
        
        setTimeout(() => {
            map.invalidateSize();
        }, 200);
    }
}

function updateMapPosition(lat, lng) {
    if (map && mapMarker) {
        map.invalidateSize(); 
        
        map.setView([lat, lng], 16);
        mapMarker.setLatLng([lat, lng]);
        mapMarker.bindPopup("Estás aquí").openPopup();
    }
}


function resetFormState() {
    capturedPhotoBase64 = null;
    currentPosition.latitude = null;
    currentPosition.longitude = null;
    
    locationCoords.classList.add('hidden');
    locationStatus.textContent = "Ubicación pendiente...";
    
    document.getElementById('photo-preview').classList.add('hidden');
    document.getElementById('photo-preview').src = "";
    btnStartCamera.textContent = "Encender Cámara";
    btnCapture.classList.add('hidden');
}