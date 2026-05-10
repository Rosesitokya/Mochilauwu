import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";

// Tu configuración (la que pasaste)
const firebaseConfig = {
  apiKey: "AIzaSyAjjBNGAp3Z6-Au4ZRsXpMQ5VIMObHzNLQ",
  authDomain: "gpsuwu-42fa0.firebaseapp.com",
  databaseURL: "https://gpsuwu-42fa0-default-rtdb.firebaseio.com",
  projectId: "gpsuwu-42fa0",
  storageBucket: "gpsuwu-42fa0.firebasestorage.app",
  messagingSenderId: "406895757058",
  appId: "1:406895757058:web:bfd3a7e06515059d9be41b",
  measurementId: "G-T2XF4ZGJ5Q"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// --- Configuración del Mapa (Leaflet) ---
const map = L.map('map').setView([-12.0464, -77.0428], 15);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
let marker = L.marker([-12.0464, -77.0428]).addTo(map);

// --- Escuchar cambios en la base de datos ---
const mochilaRef = ref(db, 'mochila');

onValue(mochilaRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
        const { lat, lng, alerta, fecha } = data;
        
        // Mover el marcador en el mapa
        const newPos = [lat, lng];
        marker.setLatLng(newPos);
        map.setView(newPos);

        // Actualizar textos
        document.getElementById('coords').innerText = `Ubicación: ${lat}, ${lng}`;
        document.getElementById('timestamp').innerText = `Última actualización: ${fecha}`;

        // Alarma visual
        const statusBar = document.getElementById('status-bar');
        if (alerta) {
            statusBar.innerText = "¡ALERTA: MOCHILA ABIERTA!";
            statusBar.className = "danger";
        } else {
            statusBar.innerText = "ESTADO: MOCHILA CERRADA";
            statusBar.className = "safe";
        }
    }
});