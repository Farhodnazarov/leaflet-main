const showMap = (mapName, viewMap, viewMapKordinata) => {
  const map = L.map(mapName).setView(viewMapKordinata, 13);

  L.tileLayer(viewMap, {
    maxZoom: 19,
    attribution:
      "<a href='https://leafletjs.com/' target='_blank'>go to leaflet</a>",
  }).addTo(map);

  let marker = L.marker([41.3356053240847, 69.23672678872543]).addTo(map);

  marker.bindPopup("<b><u>Farg'ona KFC joylashuvi</u></b>").openPopup();
};

showMap(
  "map",
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  [40.372683821548755, 71.79629391492615]
);
showMap(
  "map1",
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  [41.30363211574152, 69.24227181684918]
);

//   https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
//   https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}{r}.png
// https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}
