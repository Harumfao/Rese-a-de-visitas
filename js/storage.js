const LOCAL_STORAGE_KEY = 'registros_visitas_tp2';

/**
 * Obtiene todas las visitas guardadas en el LocalStorage.
 * @returns {Array} 
 */
function getVisitsFromLocalStorage() {
    const visitsString = localStorage.getItem(LOCAL_STORAGE_KEY);
    
    // Si no hay datos guardados, retornamos un array vacío
    if (!visitsString) {
        return [];
    }
    
    try {
        return JSON.parse(visitsString);
    } catch (e) {
        console.error("Error al parsear los datos de LocalStorage", e);
        return [];
    }
}

/**
 * Guarda un nuevo registro de visita en el LocalStorage.
 * @param {Object} visitData 
 * @returns {Array} 
 */
function saveVisitToLocalStorage(visitData) {
    const existingVisits = getVisitsFromLocalStorage();
    
    existingVisits.unshift(visitData);
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existingVisits));
    
    return existingVisits;
}

/**
 * Renderiza las reseñas o visitas en el muro.
 * @param {Array} [datosServidor=null] 
 */
function renderVisitsHistory(datosServidor = null) {
    const container = document.getElementById('history-container');
    
    // Si vinieron datos del servidor de PHP usamos esos, sino usamos el LocalStorage local
    const listaResenas = datosServidor ? datosServidor : getVisitsFromLocalStorage();


    if (!listaResenas || listaResenas.length === 0) {
        container.innerHTML = '<p class="empty-msg">No hay visitas registradas localmente.</p>';
        return;
    }


    container.innerHTML = '';

    listaResenas.forEach((item, index) => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'visit-item';

        const usuario = item.usser || item.username || 'Anónimo';
        const observacion = item.description || item.observation || '';
        const foto = item.images || item.photo || '';
        const fecha = item.fecha || item.dateTime || '';

        tarjeta.innerHTML = `
            <p><strong>👤 Usuario:</strong> ${escapeHTML(usuario)}</p>
            <p><small>📅 Fecha y Hora: ${fecha}</small></p>
            <p><strong>Descripción:</strong> ${escapeHTML(observacion)}</p>
            ${foto ? `<img src="${foto}" alt="Fotografía del lugar">` : ''}
        `;

        container.appendChild(tarjeta);
    });
}
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}