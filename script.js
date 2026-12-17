peroconst cielo = document.getElementById("cielo");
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
  },
  {
  titulo: "Carita hermosa 😍",
  texto: "Eres increiblemente hermosa amor, todo de tu cara es completamente arte puro bebe, realmente me parece que tu belleza es indescriptible, a ese nivel exorbitante esta mi amor, siempre que prendo mi celu, me quedo viendo un rato tu hermosa cara en mi fondo de pantalla antes de nada, es que eres increiblemente hermosa amor."
},
{
  titulo: "Tus ojitos 🥴",
  texto: "Una de las cosas que más amo de ti son tus ojos, un cafe precioso, que contiene un brillo impresionante, sin duda son algo en lo que con gusto podria perderme viendolos por horas y cada vez tener mas ganas de seguir viendolos, es que son preciosos, almenos si admites que son lindos, pero lindos se queda demasiado corto para lo bellos que son."
},
{
  titulo: "Gracias por existir ☺️",
  texto: "De verdad que no habría nada que me hubiera echo mas feliz que conocerte mi amor, eres mi chica ideal, eres lo mejor, y quiero seguir conociendote aun mas, para poder amarte de una mejor forma y conocer cada parte de ti para que de verdad notes que te amo y que se todo de ti, tu comida favorita, tus flores favoritas, tus animes favoritos, que te gusta jugar o lo que sea mientras te involucre a ti."
},
{
  titulo: "Elejirte 😻",
  texto: "Neta que cada que te pienso, te me haces mas hermosa e importante para mi, bebe de verdad eres the G.O.A.T ;) sepas que siempre te voy a preferir a ti ante todo mi amor, entre tantas personas en este mundo, eres la unica que quiero seguir conociendo mas y mas hasta el fin de los tiempos."
},
{
  titulo: "Mi apoyo ;3 😺",
  texto: "Te ofrezco y te ofrecere todo mi apoyo incondicionalmente, tu siempre me apoyaste mi amor, aveces decias que no ayudabas mucho, pero siempre recordare cada vez que pude confiar en ti y pudiste entenderme de la forma que siempre quise, nunca dudes en confiar en mi para lo que sea mi niña, su bebito siempre estara para usted sin importar nada."
},
{
  titulo: "Mi dia a dia 🌷",
  texto: "No se en que momento formaste parte de cada dia de mi vida, pero quiero que siga siendo asi por siempre, por ti, cada dia suena mucho mas lindo y divertido fuera de lo monotonos que eran sin mi pequeña Ita."
},
{
  titulo: "Una familia contigo 😸",
  texto: "Algo que necesito en mi dia a dia, es ya tener a nuestros hermosos hijos, un hijo y una hija, y si gustas tener mas, quiero compartir con ellos y vestirlos junto a ti, y ser el mejor padre del mundo para ellos, asi como un increible esposo para mi querida esposa, te amo y solo quiero formar este vinculo contigo."
}, 
{
  titulo: "Mi estrella preferida ⭐",
  texto: "Pequeña, nunca olvides lo que eres para mi, eres especial, eres mi todo, siempre te apoyare y amare pase lo que pase, y dare todo de mi por que podamos vivir esta vida amandonos y siendo felices, jamas te cambiaria por nadie ni nada, no necesito a nadie mas que no seas tu bebé, eres mi prioridad mi niña, solo por ti quiero ser la mejor persona posible, quien ame cada parte de ti, mi amor se que tienes tus inseguridades y es normal mi vida, crees tener defectos, los cuales yo amo cada parte de ellos, para mi no tienes nada mal mi amor, solo eres totalmente perfecta, y solo quiero que llegue el  en el que llegue a casa, te vea a ti con nuestroa hijos, y poder acariciar tu hermosl pelo, te amo."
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
