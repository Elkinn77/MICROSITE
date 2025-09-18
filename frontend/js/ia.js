// frontend/js/ia.js
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnBuscar");
  const input = document.getElementById("interes");
  const resultado = document.getElementById("resultado");

  // Cambia esta URL si tu backend está en otro host/puerto
  const IA_ENDPOINT = "http://127.0.0.1:8000/ia";

  btn.addEventListener("click", buscar);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") buscar(); });

  async function buscar() {
    const valor = input.value.trim();
    resultado.innerHTML = ""; // limpiar
    if (!valor) {
      resultado.innerHTML = `<p style="color:#b91c1c">Escribe una palabra para buscar (ej: acción, aventura, creativo).</p>`;
      return;
    }

    // Mostrar loading
    resultado.innerHTML = `<p>🔎 Buscando recomendación para "<strong>${escapeHtml(valor)}</strong>"...</p>`;

    try {
      const res = await fetch(IA_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interes: valor })
      });

      const data = await res.json();

      if (data.recomendacion) {
        renderRecomendacion(data.recomendacion);
      } else if (data.mensaje) {
        resultado.innerHTML = `<p>${escapeHtml(data.mensaje)}</p>`;
      } else {
        resultado.innerHTML = `<p>Respuesta inesperada del servidor.</p>`;
      }
    } catch (err) {
      console.error(err);
      resultado.innerHTML = `<p style="color:#b91c1c">Error al conectar con el servidor. Asegúrate de que el backend esté corriendo en http://127.0.0.1:8000</p>`;
    }
  }

  function renderRecomendacion(juego) {
    // juego.imagen se asume relativo a /frontend/images/<imagen>
    const imagenSrc = `images/${juego.imagen || ""}`;
    const videoUrl = juego.video_url || juego.video || "";

    resultado.innerHTML = `
      <div class="titulo">${escapeHtml(juego.titulo)}</div>
      <div class="descripcion">${escapeHtml(juego.descripcion)}</div>
      <div class="media">
        <div>
          ${juego.imagen ? `<img class="thumb" src="${escapeHtml(imagenSrc)}" alt="${escapeHtml(juego.titulo)}">` : ""}
        </div>
        <div>
          ${videoUrl ? `<iframe src="${escapeHtml(videoUrl)}" title="${escapeHtml(juego.titulo)} video" allowfullscreen></iframe>` : ""}
        </div>
      </div>
      <div style="margin-top:10px; color:#444"><strong>Resumen:</strong> ${escapeHtml(juego.long_desc || "")}</div>
    `;
  }

  // Pequeña función para evitar XSS si muestras texto del servidor
  function escapeHtml(str) {
    if (!str && str !== 0) return "";
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }
});
