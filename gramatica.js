const gramatica = {
  inicio: ["ERROR 404: #sujeto# #adjetivo# #accion# #espacio# #detalle#."],
  sujeto: [
    "El hámster del servidor",
    "La memoria RAM",
    "El compilador",
    "Un puntero nulo"
  ],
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
  espacio: [
    "la base de datos",
    "el archivo principal",
    "la nube",
    "la tarjeta gráfica"
  ],
  detalle: [
    "de producción",
    "un viernes a última hora",
    "sin guardar copia de seguridad",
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