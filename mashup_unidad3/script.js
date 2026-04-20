// 1. CONFIGURACIÓN DE MAPA (Geolocalización)
const map = L.map('map').setView([25.4232, -100.9927], 13); // Coordenadas de Saltillo
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
L.marker([25.4232, -100.9927]).addTo(map).bindPopup('Usuario aquí').openPopup();

// 2. BUSCADOR DE YOUTUBE (Redes Sociales)
function buscarVideo() {
    const query = document.getElementById('ytSearch').value;
    const res = document.getElementById('ytResult');
    res.innerHTML = `<p class="small">Simulando búsqueda de: <b>${query}</b> en API v3...</p>
                     <img src="https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg" class="img-fluid">`;
}

// 3. MERCADO LIBRE (E-commerce)
fetch('https://api.mercadolibre.com/sites/MLM/search?q=iphone')
    .then(response => response.json())
    .then(data => {
        const item = data.results[0];
        document.getElementById('mlProduct').innerHTML = `
            <h6>${item.title}</h6>
            <img src="${item.thumbnail}" alt="product">
            <p class="text-success">$${item.price} MXN</p>
            <a href="${item.permalink}" target="_blank" class="btn btn-primary btn-sm">Ver producto</a>
        `;
    });

// 4. SIMULACIÓN DE BASE DE DATOS (Nube)
function guardarEnNube() {
    const user = document.getElementById('dbUser').value;
    if(!user) return alert("Escribe un nombre");
    
    document.getElementById('dbStatus').innerHTML = "Conectando con Firestore...";
    setTimeout(() => {
        document.getElementById('dbStatus').innerHTML = `<span class="text-success">✔ Usuario "${user}" registrado en la nube exitosamente.</span>`;
    }, 2000);
}

// 5. PROTOCOLOS (Notificaciones)
function enviarAlerta() {
    Swal.fire({
        title: '¡Notificación Push!',
        text: 'Protocolo de comunicación activado. Mensaje enviado al servidor.',
        icon: 'success',
        confirmButtonText: 'Entendido'
    });
}