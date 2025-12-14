const bedrijfLat = 51.068027;
const bedrijfLng = 4.357342;

const map = L.map('map').setView([bedrijfLat, bedrijfLng], 16);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

L.marker([bedrijfLat, bedrijfLng]).addTo(map)
  .bindPopup('Hier bevindt zich ons bedrijf!')
  .openPopup();