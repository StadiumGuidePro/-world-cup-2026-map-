var map = L.map('map').setView([37.7749, -122.4194], 5); // Početna tačka (SAD, San Francisco)

// Dodavanje OpenStreetMap tile layer-a
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Funkcija za dodavanje markera sa ikonama
function addMarker(lat, lon, title, iconUrl) {
    var icon = L.icon({
        iconUrl: iconUrl,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
    });
    var marker = L.marker([lat, lon], {icon: icon}).addTo(map);
    marker.bindPopup(title);
}

// Gradovi (16 gradova za Svetsko Prvenstvo)
var cities = [
    { name: "Los Angeles", lat: 34.0522, lon: -118.2437 },
    { name: "Dallas", lat: 32.7767, lon: -96.7970 },
    { name: "Houston", lat: 29.7604, lon: -95.3698 },
    { name: "Toronto", lat: 43.65107, lon: -79.347015 },
    { name: "Vancouver", lat: 49.2827, lon: -123.1207 },
    { name: "Mexico City", lat: 19.4326, lon: -99.1332 },
    { name: "Monterrey", lat: 25.6710, lon: -100.3090 },
    { name: "Montreal", lat: 45.5017, lon: -73.5673 },
    { name: "New York", lat: 40.7128, lon: -74.0060 },
    { name: "San Francisco", lat: 37.7749, lon: -122.4194 },
    { name: "Chicago", lat: 41.8781, lon: -87.6298 },
    { name: "Boston", lat: 42.3601, lon: -71.0589 },
    { name: "Miami", lat: 25.7617, lon: -80.1918 },
    { name: "Cleveland", lat: 41.4993, lon: -81.6944 }
];

// Dodavanje markera za gradove
cities.forEach(function(city) {
    addMarker(city.lat, city.lon, city.name, 'assets/city-icon.png');  // Dodaj ikonu po izboru
});

// Stadioni
var stadiums = [
    { name: "SoFi Stadium", lat: 34.0736, lon: -118.2208 },
    { name: "MetLife Stadium", lat: 40.8136, lon: -74.0747 },
    { name: "Lumen Field", lat: 47.5952, lon: -122.3321 }
];

stadiums.forEach(function(stadium) {
    addMarker(stadium.lat, stadium.lon, stadium.name, 'assets/stadium-icon.png');  // Dodaj ikonu stadiona
});

// Dodavanje metro linije (primer)
var metroLine = [
    [37.7749, -122.4194],  // San Francisco
    [34.0522, -118.2437]   // Los Angeles
];

// Nacrtaj liniju metroa
L.polyline(metroLine, {color: 'blue'}).addTo(map);

// Filtriranje po gradovima
document.getElementById('los-angeles').onclick = function() {
    map.setView([34.0522, -118.2437], 10); // Los Angeles
};

document.getElementById('vancouver').onclick = function() {
    map.setView([49.2827, -123.1207], 10); // Vancouver
};

// Filtriranje po POI
document.getElementById('atm').onclick = function() {
    addMarker(34.0522, -118.2437, "ATM in Los Angeles", 'assets/atm-icon.png');
};

document.getElementById('hotel').onclick = function() {
    addMarker(34.0522, -118.2437, "Hotel in Los Angeles", 'assets/hotel-icon.png');
};
