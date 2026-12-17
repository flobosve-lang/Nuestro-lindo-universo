
const cielo = document.getElementById("cielo");
const ventana = document.getElementById("mensaje");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");

const mensajes = [
  {
    titulo: "Mi estrella favorita ⭐",
    texto: "Entre millones de personas, tuve la suerte de encontrarte."
  },
  {
    titulo: "Tu sonrisa 💗",
    texto: "Tienes una forma especial de hacer más bonitos mis días."
  },
  {
    titulo: "Un recuerdo",
    texto: "Cada momento contigo es algo que quiero guardar para siempre."
  },
  {
    titulo: "Mi inspiración",
    texto: "Eres la inspiración de muchos de los versos que escribo."
  },
  {
    titulo: "Nuestro futuro 🌙",
    texto: "Espero que nos queden muchísimas historias por vivir."
  },
  {
    titulo: "Mi promesa",
    texto: "Quiero seguir cuidando y valorando lo bonito que estamos construyendo."
  },
  {
    titulo: "Mi pequeñita ❤️",
    texto: "De todos los universos posibles, elegiría compartir este contigo."
  }
];

for (let i = 0; i < 15; i++) {
  const estrella = document.createElement("button");

  estrella.className = "estrella";
  estrella.setAttribute("aria-label", "Descubrir mensaje");

  const tamaño = Math.random() * 6 + 5;

  estrella.style.width = tamaño + "px";
  estrella.style.height = tamaño + "px";
  estrella.style.left = Math.random() * 94 + "%";
  estrella.style.top = Math.random() * 90 + "%";
  estrella.style.animationDelay = Math.random() * 2 + "s";

  estrella.addEventListener("click", () => {
    const mensaje = mensajes[i % mensajes.length];

    titulo.textContent = mensaje.titulo;
    texto.textContent = mensaje.texto;

    ventana.classList.add("visible");
  });

  cielo.appendChild(estrella);
}

document.getElementById("cerrar").addEventListener("click", () => {
  ventana.classList.remove("visible");
});

ventana.addEventListener("click", (evento) => {
  if (evento.target === ventana) {
    ventana.classList.remove("visible");
  }
});
