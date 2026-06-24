const videoElement = document.getElementById('video');
const canvasElement = document.getElementById('canvas');
const photoPreview = document.getElementById('photo-preview');

// Variable para almacenar el stream de la cámara y poder apagarlo después
let localStream = null;

/**
 * Activa la cámara trasera o delantera del dispositivo 
 * @returns {Promise<MediaStream>} 
 */
function startCamera() {
    return new Promise((resolve, reject) => {
        // Verificar soporte de la API en el navegador
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            const errorMsg = "Tu navegador no soporta el acceso a la cámara.";
            reject({ message: errorMsg });
            return;
        }

        // Configuración para celulares 
        const constraints = {
            video: {
                facingMode: "environment", 
                width: { ideal: 640 },       
                height: { ideal: 480 }
            },
            audio: false 
        };

        // Solicitar permisos y iniciar stream
        navigator.mediaDevices.getUserMedia(constraints)
            .then((stream) => {
                localStream = stream;
                videoElement.srcObject = stream;
                
                // Mostramos el video y ocultamos cualquier foto capturada antes
                videoElement.classList.remove('hidden');
                photoPreview.classList.add('hidden');
                
                resolve(stream);
            })
            .catch((error) => {
                let userFriendlyMessage = "Error al acceder a la cámara.";
                
                // Manejo de denegación de permisos
                if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
                    userFriendlyMessage = "Permiso denegado. Debes autorizar el uso de la cámara para tomar la foto.";
                } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
                    userFriendlyMessage = "No se detectó ninguna cámara funcional en este dispositivo.";
                }
                
                reject({ name: error.name, message: userFriendlyMessage });
            });
    });
}

/**
 * Captura un cuadro del video en vivo, lo dibuja en el canvas y devuelve la imagen en formato Base64.
 * @returns {string} .
 */
function takePhoto() {
    if (!localStream) {
        return null;
    }

    // Ajustar el tamaño del canvas 
    canvasElement.width = videoElement.videoWidth;
    canvasElement.height = videoElement.videoHeight;

    const context = canvasElement.getContext('2d');
    context.drawImage(videoElement, 0, 0, canvasElement.width, canvasElement.height);

    const imageDataUrl = canvasElement.toDataURL('image/jpeg', 0.7);

    photoPreview.src = imageDataUrl;
    photoPreview.classList.remove('hidden');
    videoElement.classList.add('hidden');

    stopCamera();

    return imageDataUrl;
}

/**
 * Detiene la transmisión de la cámara.
 */
function stopCamera() {
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        localStream = null;
        videoElement.srcObject = null;
    }
}