// Leaflet map initialization for show page
window.addEventListener('DOMContentLoaded', function() {
  const mapDiv = document.getElementById('map');
  if (!mapDiv) return;
  const lat = mapDiv.getAttribute('data-lat');
  const lng = mapDiv.getAttribute('data-lng');
  if (!lat || !lng) return;
  const map = L.map('map').setView([lat, lng], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
  }).addTo(map);
  L.marker([lat, lng]).addTo(map)
    .bindPopup('Your precise location')
    .openPopup();
});