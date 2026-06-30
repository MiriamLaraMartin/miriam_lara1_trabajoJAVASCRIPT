let options = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0
};

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error, options);
} else {
    alert("Los servicios de geolocalización no están disponibles");
    cargarMapaPorDefecto();
}

function success(position) {
    let latitude = position.coords.latitude; 
    let longitude = position.coords.longitude;
    inicializarMapa(latitude, longitude);
}

function error() {
    console.log("No se pudo obtener la ubicación automáticamente. Usando ubicación por defecto...");
    let latDefecto = 37.17648; 
    let lngDefecto = -3.59793;
    inicializarMapa(latDefecto, lngDefecto);
}

function inicializarMapa(lat, lng) {

    let map = L.map('map').setView([lat, lng], 14);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: 'Mi OpenStreetMap'
    }).addTo(map);

    L.Routing.control({
        waypoints: [
            L.latLng(lat, lng),
            L.latLng(40.52850, -3.62369)
        ],
        language: 'es',
    }).addTo(map);
}


