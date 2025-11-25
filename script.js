// ==================================================================
// ## MAPA INTERACTIVO LEAFLET (Rutas REALES con Leaflet Routing Machine)
// ==================================================================

// Puntos fijos (Coordenadas de los destinos principales)
const CENTRAL_ORIZABA_COORDS = [18.85098291696703, -97.10136479607729];
const ESCALA_TEQUILA_COORDS = [18.727298840995562, -97.07075640125024];
const CENTRAL_ZONGOLICA_COORDS = [18.666456343908916, -96.99862486727893];
const CENTRAL_TEHUIPANGO_COORDS = [18.517917827953546, -97.05689598474257];

// 1. Inicializar el mapa
const map = L.map('map').setView(CENTRAL_ORIZABA_COORDS, 10);

// 2. Añadir la capa visual (el diseño del mapa)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// 3. Variables para controlar las rutas
let rutaZongolicaControl = null;
let rutaTehuipangoControl = null;

// 4. Función para crear ruta Orizaba - Zongolica
function activarRutaZongolica() {
    if (!rutaZongolicaControl) {
        rutaZongolicaControl = L.Routing.control({
            waypoints: [
                L.latLng(CENTRAL_ORIZABA_COORDS[0], CENTRAL_ORIZABA_COORDS[1]),
                L.latLng(CENTRAL_ZONGOLICA_COORDS[0], CENTRAL_ZONGOLICA_COORDS[1])
            ],
            routeWhileDragging: false,
            showAlternatives: false,
            lineOptions: {
                styles: [
                    {color: 'darkorange', opacity: 0.8, weight: 6}
                ]
            },
            createMarker: function() { return null; }, // No mostrar marcadores por defecto
            addWaypoints: false, // No permitir agregar waypoints
            router: L.Routing.osrmv1({
                serviceUrl: 'https://router.project-osrm.org/route/v1'
            })
        }).addTo(map);
        
        // Añadir marcadores personalizados para puntos clave
        addCustomMarkers('Zongolica');
    }
}

// 5. Función para crear ruta Orizaba - Tehuipango
function activarRutaTehuipango() {
    if (!rutaTehuipangoControl) {
        rutaTehuipangoControl = L.Routing.control({
            waypoints: [
                L.latLng(CENTRAL_ORIZABA_COORDS[0], CENTRAL_ORIZABA_COORDS[1]),
                L.latLng(CENTRAL_TEHUIPANGO_COORDS[0], CENTRAL_TEHUIPANGO_COORDS[1])
            ],
            routeWhileDragging: false,
            showAlternatives: false,
            lineOptions: {
                styles: [
                    {color: 'darkturquoise', opacity: 0.8, weight: 6}
                ]
            },
            createMarker: function() { return null; },
            addWaypoints: false,
            router: L.Routing.osrmv1({
                serviceUrl: 'https://router.project-osrm.org/route/v1'
            })
        }).addTo(map);
        
        // Añadir marcadores personalizados para puntos clave
        addCustomMarkers('Tehuipango');
    }
}

// 6. Función para añadir marcadores personalizados en puntos clave
function addCustomMarkers(rutaTipo) {
    // Marcador Orizaba
    L.circleMarker(CENTRAL_ORIZABA_COORDS, {
        radius: 8,
        fillColor: 'darkorange',
        color: '#000',
        weight: 1,
        opacity: 1,
        fillOpacity: 0.8
    }).bindPopup("📍 Central Orizaba (Salida/Llegada)").addTo(map);

    // Marcador Tequila (escala)
    L.circleMarker(ESCALA_TEQUILA_COORDS, {
        radius: 7,
        fillColor: 'darkorange',
        color: '#000',
        weight: 1,
        opacity: 1,
        fillOpacity: 0.8
    }).bindPopup("🚌 Escala en Tequila").addTo(map);

    // Marcador destino final
    if (rutaTipo === 'Zongolica') {
        L.circleMarker(CENTRAL_ZONGOLICA_COORDS, {
            radius: 8,
            fillColor: 'darkorange',
            color: '#000',
            weight: 1,
            opacity: 1,
            fillOpacity: 0.8
        }).bindPopup("🏁 Terminal Zongolica").addTo(map);
    } else {
        L.circleMarker(CENTRAL_TEHUIPANGO_COORDS, {
            radius: 8,
            fillColor: 'darkturquoise',
            color: '#000',
            weight: 1,
            opacity: 1,
            fillOpacity: 0.8
        }).bindPopup("🏁 Terminal Tehuipango").addTo(map);
    }
}

// 7. Función para eliminar rutas
function eliminarRuta(control) {
    if (control) {
        map.removeControl(control);
        return null;
    }
    return null;
}

// 8. Control de checkboxes
document.getElementById('filtro-amarilla').addEventListener('change', function(e) {
    if (e.target.checked) {
        activarRutaZongolica();
    } else {
        rutaZongolicaControl = eliminarRuta(rutaZongolicaControl);
        // Limpiar marcadores específicos si es necesario
    }
});

document.getElementById('filtro-turquesa').addEventListener('change', function(e) {
    if (e.target.checked) {
        activarRutaTehuipango();
    } else {
        rutaTehuipangoControl = eliminarRuta(rutaTehuipangoControl);
        // Limpiar marcadores específicos si es necesario
    }
});

// 9. Ajustar vista del mapa para mostrar todas las rutas posibles
setTimeout(() => {
    const bounds = L.latLngBounds([
        CENTRAL_ORIZABA_COORDS,
        CENTRAL_ZONGOLICA_COORDS,
        CENTRAL_TEHUIPANGO_COORDS
    ]);
    map.fitBounds(bounds.pad(0.15));
    map.invalidateSize();
}, 1000);

// 10. Activar rutas inicialmente si los checkboxes están marcados
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        if (document.getElementById('filtro-amarilla').checked) {
            activarRutaZongolica();
        }
        if (document.getElementById('filtro-turquesa').checked) {
            activarRutaTehuipango();
        }
    }, 1500);
});

// ==================================================================
// ## GESTIÓN DEL ACORDEÓN (Horarios) - MANTENIDO IGUAL
// ==================================================================
function setupAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            header.classList.toggle('active');

            // Cierra si está abierto
            if (content.style.maxHeight && content.classList.contains('active')) {
                content.style.maxHeight = null;
                content.classList.remove('active');
            } else {
                // Abre, ajustando al tamaño real del contenido (scrollHeight)
                content.style.maxHeight = content.scrollHeight + "px"; 
                content.classList.add('active');
            }
        });
    });
}

// Llama a la función de configuración después de que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', setupAccordion);