
const cielo = document.getElementById("cielo");
const ventana = document.getElementById("mensaje");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");

const mensajes = [
  {
    titulo: "Mi niñita preciosa ❤",
    texto: "Mi amor, me crea o no, usted es la niña mas hermosa de todo el universo, amo todas y cada una de sus cualidades mi vida, eres perfectamente especial y hermosa."
  },
  {
    titulo: "Mi pequeña loquilla 😜",
    texto: "Mi amor, eres la niña mas divertida del mundo, realmente eres muy graciosa amor y me divierten bastante tus locuras :) amo cuando eres tu misma y muestras ese lado tan especial de ti que me saca sonrisas tan bellas."
  },
  {
    titulo: "Momentos especiales 💖",
    texto: "Mi vida, contigo cada momento se puede volver facilmente el mejor momento de mi vida, por el momento no podremos superar el momento en el que te pedi ser mi novia, si queremls superarlo, aun necesito que llegue el momento en el que te pida matrimonio mi amor."
  },
  {
    titulo: "Mi inspiración 🥰",
    texto: "Quien diria que una niña podria hacerme una persona tan linda y amigable :) solo con usted si mi amor? nadie mas merece ser tratado como mi pequeñita linda que la amo tanto y cada dia me demuestra el por que debo ser mejor para ella."
  },
  {
    titulo: "El pasar del tiempo 🌙",
    texto: "Aun nos faltan muchas cosas mi amor, vernos, el primer beso, casarmos, tener hijos y muchisimas cosas mas mi amor, pero lo unico que se, es que quiero vivir esas cosas solo contigo y con nadie mas, ya que no podria entregarle todo mi amor a alguien que no sea usted mi amada."
  },
  {
    titulo: "Promesa 💝",
    texto: "Quiero prometerte algo mi amor, siempre te tratarte de buena forma y te amare sin importar que tengamos problemas o por lo que sea que estemos pasando, ya que tu me enseñaste a ser mas linda persona y mereces un buen trato mi vida."
  },
  {
    titulo: "Mi pequeñita ❤️",
    texto: "Dicen que hay un sin fin de universos y realidades, no estoy seguro de que sea asi, pero de lo que estoy completamente seguro, es que quiero amarte en todos esos universos y realidades de una forma especial, por que eres la niña mas tierna del mundo."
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
