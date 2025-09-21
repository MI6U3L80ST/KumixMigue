// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Intenté con todas mis fuerzas no dejarte ir", time: 4 },
{ text: "No me gusta la vista", time: 9 },
{ text: "Desde la mitad hacia abajo", time: 12 },
{ text: "Solo prométeme que no será lento", time: 17 },
{ text: "¿Sentiré el impacto contra el suelo?", time: 23 },
{ text: "Intenté ser algo que nunca sería", time: 31 },
{ text: "¿Por qué desperdiciar otra hora preciosa?", time: 38 },
{ text: "¿Por qué desperdiciar otra gota preciosa?", time: 41 },
{ text: "Prefiero dejar al menos un legado", time: 45 },
{ text: "Familiar, un pensamiento tan familiar", time: 51 },
{ text: "Déjame cerrar los ojos con dignidad", time: 57 },
{ text: "Terminemos todo, el mundo no tardará en seguirnos", time: 64 },
{ text: "Entonces, ¿cuál es el punto de quedarse?", time: 73 },
{ text: "Todo se va a encender en llamas, lo sé", time: 76 },
{ text: "Sí, lo sé", time: 82 },
{ text: "Oh-oh-oh", time: 86 },
{ text: "Hey-hey", time: 98 },
{ text: "Oh-oh", time: 104 },
{ text: "(Hey)", time: 110 },
{ text: "Solo mantén mi corazón latiendo cerca de ti", time: 112 },
{ text: "Recuerda cómo siempre late por ti", time: 117 },
{ text: "Caigo a la velocidad de la luz", time: 123 },
{ text: "Miro tu rostro que se encoge, no llores", time: 129 },
{ text: "Sabes que mi corazón te pertenece", time: 135 },
{ text: "Una última vez, di que tú también me quieres", time: 140 },
{ text: "Las únicas palabras que me dieron vida", time: 146 },
{ text: "Ahora te veré al otro lado", time: 152 },
{ text: "Oh-oh, oh-oh, oh-oh", time: 158 },
{ text: "Oh-oh, oh-oh, oh-oh", time: 163 },
{ text: "Oh-oh, oh-oh, oh-oh", time: 168 },
{ text: "Oh-oh, oh-oh, oh-oh", time: 174 },
{ text: "Oh, mamá, rezaré", time: 184 },
{ text: "Estoy huyendo", time: 191 },
{ text: "Oh-oh", time: 194 },
{ text: "Hey-hey (oh, no)", time: 197 },
{ text: "Oh-oh", time: 201 },
{ text: "Hey-hey", time: 204 },
{ text: "¿Es una amenaza y no una promesa?", time: 207 },
{ text: "Si estás buscando rabia", time: 210 },
{ text: "Si estás buscando furia", time: 217 },
{ text: "Silencio por días", time: 223 },
{ text: "Cariño, huyendo", time: 230 },
{ text: "Ay-yeah", time: 234 },
{ text: "¿Es una amenaza y no una promesa?", time: 237 },
{ text: "¿Es una amenaza y no una promesa?", time: 241 },
{ text: "Sí, sí", time: 245 },
{ text: "Ah-ha (oh)", time: 248 },
{ text: "Ah-ha (oh)", time: 251 },
{ text: "Ah-ha", time: 255 },
{ text: "Ah-ha", time: 259 },
{ text: "Mamá, rezaré", time: 261 },
{ text: "Mamá, rezaré", time: 265 }
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);