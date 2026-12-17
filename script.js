
(() => {
  const cielo = document.getElementById("cielo");
  const ventana = document.getElementById("mensaje");
  const titulo = document.getElementById("titulo");
  const texto = document.getElementById("texto");
  const cerrar = document.getElementById("cerrar");

  // Evitar errores si falta algún elemento del HTML.
  if (!cielo || !ventana || !titulo || !texto || !cerrar) {
    console.error("No se encontraron todos los elementos necesarios del HTML.");
    return;
  }

  // Evitar inicializar el sistema dos veces.
  if (cielo.dataset.inicializado === "true") return;
  cielo.dataset.inicializado = "true";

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

  // Comprobar que existan exactamente 15 mensajes.
  if (mensajes.length !== 15) {
    console.error("La lista debe contener exactamente 15 mensajes.");
    return;
  }

  // Limpiar las estrellas anteriores.
  cielo.innerHTML = "";

  // Crear 15 posiciones distribuidas en una cuadrícula de 5 x 3.
  const posiciones = [];

  for (let fila = 0; fila < 3; fila++) {
    for (let columna = 0; columna < 5; columna++) {
      posiciones.push({ fila, columna });
    }
  }

  // Mezclar las posiciones para distribuir las estrellas.
  for (let i = posiciones.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [posiciones[i], posiciones[j]] = [posiciones[j], posiciones[i]];
  }

  // Crear una estrella por cada mensaje.
  mensajes.forEach((mensaje, indice) => {
    const estrella = document.createElement("button");
    const posicion = posiciones[indice];

    estrella.type = "button";
    estrella.className = "estrella";
    estrella.setAttribute("aria-label", `Abrir mensaje ${indice + 1}`);

    // Posiciones separadas: cada estrella ocupa una zona distinta.
    const izquierda = 10 + posicion.columna * 20;
    const arriba = 15 + posicion.fila * 32;

    estrella.style.left = `${izquierda + (Math.random() * 6 - 3)}%`;
    estrella.style.top = `${arriba + (Math.random() * 8 - 4)}%`;
    estrella.style.animationDelay = `${Math.random() * 2}s`;

    // Guardar el índice exacto del mensaje.
    estrella.dataset.indice = indice;

    estrella.addEventListener("click", () => {
      const indiceMensaje = Number(estrella.dataset.indice);
      const mensajeElegido = mensajes[indiceMensaje];

      titulo.textContent = mensajeElegido.titulo;
      texto.textContent = mensajeElegido.texto;

      ventana.classList.add("visible");
    });

    cielo.appendChild(estrella);
  });

  // Cerrar con la X.
  cerrar.addEventListener("click", () => {
    ventana.classList.remove("visible");
  });

  // Cerrar al tocar fuera de la carta.
  ventana.addEventListener("click", (evento) => {
    if (evento.target === ventana) {
      ventana.classList.remove("visible");
    }
  });

  // Cerrar con la tecla Escape.
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      ventana.classList.remove("visible");
    }
  });

  console.log("Sistema iniciado correctamente: 15 estrellas y 15 mensajes únicos.");
})();
