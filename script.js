
const cielo = document.getElementById("cielo");
const ventana = document.getElementById("mensaje");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const cerrar = document.getElementById("cerrar");

const mensajes = [
  {
    titulo: "Mi niñita preciosa ❤️",
    texto: "Mi amor, me crea o no, usted es la niña más hermosa de todo el universo. Amo todas y cada una de sus cualidades, mi vida. Eres perfectamente especial y hermosa."
  },
  {
    titulo: "Mi pequeña loquilla 😜",
    texto: "Mi amor, eres la niña más divertida del mundo. Realmente eres muy graciosa y me divierten bastante tus locuras. Amo cuando eres tú misma y muestras ese lado tan especial de ti que me saca sonrisas tan bellas."
  },
  {
    titulo: "Momentos especiales 💖",
    texto: "Mi vida, contigo cada momento se puede volver fácilmente el mejor momento de mi vida. Por el momento, no podremos superar el momento en el que te pedí ser mi novia. Si queremos superarlo, aún necesito que llegue el momento en el que te pida matrimonio, mi amor."
  },
  {
    titulo: "Mi inspiración 🥰",
    texto: "¿Quién diría que una niña podría hacerme una persona tan linda y amigable? Solo con usted, mi amor. Nadie más merece ser tratado como mi pequeñita linda, a quien amo tanto y que cada día me demuestra por qué debo ser mejor para ella."
  },
  {
    titulo: "El pasar del tiempo 🌙",
    texto: "Aún nos faltan muchas cosas, mi amor: vernos, nuestro primer beso, casarnos, tener hijos y muchísimas cosas más. Pero lo único que sé es que quiero vivir esas cosas solo contigo y con nadie más, ya que no podría entregarle todo mi amor a alguien que no sea usted, mi amada."
  },
  {
    titulo: "Promesa 💝",
    texto: "Quiero prometerte algo, mi amor: siempre te trataré de buena forma y te amaré sin importar que tengamos problemas o por lo que sea que estemos pasando, ya que tú me enseñaste a ser una mejor persona y mereces un buen trato, mi vida."
  },
  {
    titulo: "Mi pequeñita ❤️",
    texto: "Dicen que hay un sinfín de universos y realidades. No estoy seguro de que sea así, pero de lo que estoy completamente seguro es de que quiero amarte en todos esos universos y realidades de una forma especial, porque eres la niña más tierna del mundo."
  },
  {
    titulo: "Carita hermosa 😍",
    texto: "Eres increíblemente hermosa, amor. Todo de tu cara es completamente arte puro, bebé. Realmente me parece que tu belleza es indescriptible; a ese nivel exorbitante llega mi amor. Siempre que prendo mi celu, me quedo viendo un rato tu hermosa cara en mi fondo de pantalla antes de hacer cualquier otra cosa. Es que eres increíblemente hermosa, amor."
  },
  {
    titulo: "Tus ojitos 🥴",
    texto: "Una de las cosas que más amo de ti son tus ojos, de un café precioso y con un brillo impresionante. Sin duda, son algo en lo que con gusto podría perderme viéndolos por horas y cada vez tener más ganas de seguir mirándolos. Es que son preciosos. Al menos si admites que son lindos, aunque «lindos» se queda demasiado corto para lo bellos que son."
  },
  {
    titulo: "Gracias por existir ☺️",
    texto: "De verdad que no habría nada que me hubiera hecho más feliz que conocerte, mi amor. Eres mi chica ideal, eres lo mejor y quiero seguir conociéndote aún más para poder amarte de una mejor forma y conocer cada parte de ti, para que de verdad notes que te amo y que sé todo de ti: tu comida favorita, tus flores favoritas, tus animes favoritos, qué te gusta jugar o lo que sea, mientras te involucre a ti."
  },
  {
    titulo: "Elegirte 😻",
    texto: "Neta que cada vez que te pienso, te me haces más hermosa e importante para mí. Bebé, de verdad eres the G.O.A.T ;). Sepas que siempre te voy a preferir a ti ante todo, mi amor. Entre tantas personas en este mundo, eres la única que quiero seguir conociendo más y más hasta el fin de los tiempos."
  },
  {
    titulo: "Mi apoyo ;3 😺",
    texto: "Te ofrezco y te ofreceré todo mi apoyo incondicionalmente. Tú siempre me apoyaste, mi amor. A veces decías que no ayudabas mucho, pero siempre recordaré cada vez que pude confiar en ti y pudiste entenderme de la forma que siempre quise. Nunca dudes en confiar en mí para lo que sea, mi niña. Tu bebito siempre estará para usted, sin importar nada."
  },
  {
    titulo: "Mi día a día 🌷",
    texto: "No sé en qué momento formaste parte de cada día de mi vida, pero quiero que siga siendo así por siempre. Por ti, cada día suena mucho más lindo y divertido, lejos de lo monótonos que eran mis días sin mi pequeña Ita."
  },
  {
    titulo: "Una familia contigo 😸",
    texto: "Algo que necesito en mi día a día es tener ya a nuestros hermosos hijos: un hijo y una hija. Y si gustas tener más, quiero compartir con ellos y vestirlos junto a ti, ser el mejor padre del mundo para ellos y un increíble esposo para mi querida esposa. Te amo y solo quiero formar este vínculo contigo."
  },
  {
    titulo: "Mi estrella preferida ⭐",
    texto: "Pequeña, nunca olvides lo que eres para mí. Eres especial, eres mi todo. Siempre te apoyaré y amaré pase lo que pase, y daré todo de mí para que podamos vivir esta vida amándonos y siendo felices. Jamás te cambiaría por nadie ni por nada. No necesito a nadie más que a ti, bebé. Eres mi prioridad, mi niña. Solo por ti quiero ser la mejor persona posible, alguien que ame cada parte de ti. Mi amor, sé que tienes tus inseguridades y es normal, mi vida. Crees tener defectos, los cuales amo. Para mí no tienes nada malo, mi amor. Solo eres totalmente perfecta. Y solo quiero que llegue el día en que llegue a casa, te vea a ti con nuestros hijos y pueda acariciar tu hermoso pelo. Te amo."
  }
];

// Comprobar que hay 15 mensajes.
if (mensajes.length !== 15) {
  throw new Error("La lista debe contener 15 mensajes.");
}

// Comprobar que no haya títulos repetidos.
const titulos = mensajes.map(m => m.titulo);

if (new Set(titulos).size !== 15) {
  throw new Error("Hay títulos repetidos en la lista.");
}

// Eliminar estrellas anteriores.
cielo.replaceChildren();

// Crear exactamente 15 estrellas.
for (let i = 0; i < 15; i++) {
  const estrella = document.createElement("button");

  estrella.type = "button";
  estrella.className = "estrella";
  estrella.dataset.mensaje = String(i);
  estrella.setAttribute(
    "aria-label",
    "Abrir " + mensajes[i].titulo
  );

  // Distribución de las estrellas.
  const columna = i % 5;
  const fila = Math.floor(i / 5);

  estrella.style.left =
    (10 + columna * 20 + Math.random() * 5) + "%";

  estrella.style.top =
    (12 + fila * 34 + Math.random() * 5) + "%";

  estrella.style.animationDelay =
    (Math.random() * 2) + "s";

  // Cada botón guarda su propio número de mensaje.
  estrella.onclick = function () {
    const numero = Number(this.dataset.mensaje);
    const mensajeSeleccionado = mensajes[numero];

    titulo.textContent = mensajeSeleccionado.titulo;
    texto.textContent = mensajeSeleccionado.texto;

    ventana.classList.add("visible");
  };

  cielo.appendChild(estrella);
}

// Cerrar la carta.
cerrar.onclick = function () {
  ventana.classList.remove("visible");
};

// Cerrar al tocar fuera de la carta.
ventana.onclick = function (evento) {
  if (evento.target === ventana) {
    ventana.classList.remove("visible");
  }
};

// Cerrar con Escape.
document.onkeydown = function (evento) {
  if (evento.key === "Escape") {
    ventana.classList.remove("visible");
  }
};

console.log("15 estrellas creadas y 15 mensajes asignados.");
