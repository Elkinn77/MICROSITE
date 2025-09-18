const API_URL = "http://127.0.0.1:8000";

async function cargarCatalogo() {
  try {
    const res = await fetch(`${API_URL}/items`);
    const data = await res.json();

    const contenedor = document.getElementById("catalogo");
    contenedor.innerHTML = "";

    data.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="images/${item.image.split('/').pop()}" alt="${item.title}">
        <h3>${item.title}</h3>
        <p>${item.short_desc}</p>
        <a href="detalle.html?id=${item.id}">Ver más</a>
      `;
      contenedor.appendChild(card);
    });
  } catch (err) {
    console.error("Error cargando catálogo:", err);
  }
}

cargarCatalogo();
