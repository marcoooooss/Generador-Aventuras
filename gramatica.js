const gramatica = {
  // Reto 1 (#sujeto# #adjetivo#) + Reto 2 (#espacio# #detalle#) + Reto 3 (Temática de errores)
  inicio: ["ERROR DEL SISTEMA: #sujeto# #adjetivo# #accion# #espacio# #detalle#."],
  
  sujeto: [
    "El hámster del servidor",
    "La memoria RAM",
    "El compilador",
    "Un puntero nulo"
  ],
  
  // Reto 1: Regla de adjetivos (neutros para encajar con cualquier género)
  adjetivo: [
    "rebelde",
    "sobrecalentado",
    "existencial",
    "sin cafeína"
  ],
  
  accion: [
    "ha decidido ignorar",
    "ha borrado por accidente",
    "está negociando con",
    "ha entrado en bucle infinito dentro de"
  ],
  
  // Reto 2: Lugar dividido en dos subestructuras (espacio + detalle)
  espacio: [
    "la base de datos",
    "el archivo principal",
    "la nube",
    "la tarjeta gráfica"
  ],
  
  detalle: [
    "de producción",
    "un viernes a última hora",
    "sin copia de seguridad",
    "del sistema operativo"
  ]
};

function generarTexto() {
  const aventura = new Aventura("es");
  aventura.fijarGramatica(gramatica);
  aventura.probarGramatica(gramatica);

  const texto = aventura.expandirGramatica("inicio");
  console.log(texto);

  const salida = document.getElementById("resultado");
  if (salida) {
    salida.textContent = texto;
  }
}

const boton = document.getElementById("btn-generar");
if (boton) {
  boton.addEventListener("click", generarTexto);
}

// Genera una primera frase al cargar la página
generarTexto();