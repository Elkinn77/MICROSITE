// frontend/js/detalle.js
const API_BASE = "http://127.0.0.1:8000";

function getQueryParam(name) {
  return new URLSearchParams(location.search).get(name);
}

async function loadDetail() {
  const id = getQueryParam('id');
  const cont = document.getElementById('detalle');

  if (!id) {
    cont.innerHTML = "<p>ID no proporcionado en la URL.</p>";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/videojuegos/${id}`);
    if (!res.ok) {
      cont.innerHTML = "<p>Videojuego no encontrado.</p>";
      return;
    }
    const juego = await res.json();

    cont.innerHTML = `
      <div class="detail-card">
        <h2>${juego.titulo}</h2>
        <div class="media">
          <img src="images/${juego.imagen}" alt="${juego.titulo}" class="detail-img" />
          ${juego.video_url ? `
            <div class="video-wrap">
              <iframe src="${juego.video_url}" title="${juego.titulo} - video" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen></iframe>
            </div>` : ''
        }
        </div>
        <p class="short-desc">${juego.descripcion || ''}</p>
        <p class="long-desc">${juego.long_desc || ''}</p>
      </div>
    `;
  } catch (err) {
    console.error(err);
    cont.innerHTML = "<p>Error cargando el detalle. Revisa la consola.</p>";
  }
}

document.addEventListener('DOMContentLoaded', loadDetail);
