

// Rutas hacia los archivos del back
const URL_GUARDAR = './backend/guardarPost.php';
const URL_OBTENER = './backend/getPost.php';

/**
 * Envía una  reseña al servidor
 * @param {Object} visitData 
 */
async function sendVisitToServer(visitData) {
    try {
        // 1. FormData 
        const formData = new FormData();

        
        formData.append('usser', visitData.username);
        formData.append('description', visitData.observation); 
        
        
        const coordsText = `${visitData.location.latitude}, ${visitData.location.longitude}`;
        formData.append('geo', coordsText);

        
        if (visitData.photo) {
           
            const blobFoto = base64ToBlob(visitData.photo, 'image/jpeg');
            
            formData.append('foto', blobFoto, `visita_${Date.now()}.jpg`);
        }

        //  Envio de la petición por POST al backend
        const response = await fetch(URL_GUARDAR, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Error en la respuesta del servidor al intentar guardar.');
        }

        const result = await response.json();
        
        if (result.status === 'error') {
            throw new Error('Error en la base de datos: ' + result.message);
        }

        return result;

    } catch (error) {
        console.error("Error en sendVisitToServer:", error);
        throw error;
    }
}

/**
 * Trae las reseñas almacenadas en la DB
 * @returns {Promise<Array>} 
 */
async function getVisitsFromServer() {
    try {
        const response = await fetch(URL_OBTENER);
        
        if (!response.ok) {
            throw new Error('Error en la red al intentar traer las reseñas.');
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error en getVisitsFromServer:", error);
        throw error;
    }
}


function base64ToBlob(base64Data, contentType = '') {
    const sliceSize = 512;

    const block = base64Data.split(';');
    const realData = block[1] ? block[1].split(',')[1] : block[0].split(',')[1];
    
    const byteCharacters = atob(realData);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
        const slice = byteCharacters.slice(offset, offset + sliceSize);
        const byteNumbers = new Array(slice.length);
        for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        byteArrays.push(byteArray);
    }

    return new Blob(byteArrays, { type: contentType });
}