
// Objeto global para almacenar la ubicación actual 
const currentPosition = {
    latitude: null,
    longitude: null,
    accuracy: null
};

/**
 * Obtiene la ubicación actual del dispositivo utilizando la Geolocation API.
 * @returns {Promise<Object>}
 */
function getDeviceLocation() {
    return new Promise((resolve, reject) => {
        // Verificar si el navegador soporta la API de Geolocalización
        if (!navigator.geolocation) {
            const errorMsg = "La geolocalización no es soportada por este navegador.";
            reject({ code: 0, message: errorMsg });
            return;
        }

        // Configuración para moviles
        const options = {
            enableHighAccuracy: true, 
            timeout: 10000,           
            maximumAge: 0             
        };

        // Llamada a la API del navegador
        navigator.geolocation.getCurrentPosition(
            (position) => {

                currentPosition.latitude = position.coords.latitude;
                currentPosition.longitude = position.coords.longitude;
                currentPosition.accuracy = position.coords.accuracy;

                resolve(currentPosition);
            },
            (error) => {
                // Manejo de errores 
                let userFriendlyMessage = "";

                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        userFriendlyMessage = "Permiso denegado. Debes habilitar el acceso al GPS para continuar.";
                        break;
                    case error.POSITION_UNAVAILABLE:
                        userFriendlyMessage = "La información de ubicación no está disponible actualmente.";
                        break;
                    case error.TIMEOUT:
                        userFriendlyMessage = "Se agotó el tiempo de espera para obtener la ubicación.";
                        break;
                    default:
                        userFriendlyMessage = "Ocurrió un error desconocido al intentar obtener la ubicación.";
                        break;
                }

                reject({ code: error.code, message: userFriendlyMessage });
            },
            options
        );
    });
}