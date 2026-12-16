// ============================================================
//  PERSONAJES DE LA SALA DE ESPERA
//  El orden de la lista es el orden en el que se visitan.
//
//  npc: dónde está el personaje en la sala 3D (metros)
//    x     -> izquierda (-) / derecha (+); las paredes están en -3.9 y 3.9
//    z     -> profundidad; más negativo = más al fondo (la cámara empieza en 4
//             y la puerta del fondo de la imagen está en -33)
//    giro  -> hacia dónde mira, en grados (0 = hacia la entrada, 90 = hacia la derecha)
//    pose  -> "de pie" o "sentado"
//    asiento -> para los sentados: "sofa" o "sillon" (sin asiento si la foto ya trae el suyo)
//  saludo: lo que dice al acercarte (cuadro de diálogo). Puede ser un texto o una lista
//    de frases ({ quien, texto } si habla otro); cada clic a la derecha pasa a la siguiente.
//  decorado3d: objetos de la sala 3D cerca del personaje (metros, coordenadas absolutas)
//    tipo (mesaTe, sonrisa, seto, lapida, mariposa, calabaza, murcielago),
//    x, z, y (altura, para objetos flotantes), giro (grados), texto (lápidas)
//
//  decorado: objetos de la versión 2D (pasillo-2d.html), en píxeles.
//  analisis: reservado para el texto de cada película (más adelante).
// ============================================================

const ESCENAS = [
  {
    // Primera parada: el puesto de "TAKE A NUMBER". Con un clic sale un papel con el número.
    tipo: "puesto",
    personaje: "numeros",
    nombre: "Tome su número",
    pelicula: "Sala de espera del más allá",
    anio: "",
    npc: { x: -3.1, z: -3.3, giro: 65, pose: "de pie" },
    saludo: "Bienvenido a la sala de espera del más allá. Coja su número y espere su turno.",
    ticket: { numero: "839403", texto: "Tu número es el 839403. Espera tu turno… aquí nadie tiene prisa." },
    analisis: "",
    decorado3d: [],
    decorado: []
  },
  {
    // Segunda parada: la cámara mira hacia arriba, a la pantalla con el número por el que va la espera.
    tipo: "pantalla",
    personaje: "pantalla",
    nombre: "Ahora atendiendo",
    pelicula: "Pantalla de turnos",
    anio: "",
    npc: { x: -0.9, z: -6.8, giro: 12, pose: "de pie" },
    pantalla: { numero: "839402", altura: 3.15 },
    // Sin cuadro de texto en esta parada (solo se ve la pantalla)
    saludo: "",
    analisis: "",
    decorado3d: [],
    decorado: []
  },
  {
    personaje: "bitelchus",
    nombre: "Bitelchús",
    pelicula: "Bitelchús",
    anio: 1988,
    npc: { x: 3.15, z: -5.6, giro: -90, pose: "sentado" },
    saludo: "¡Ey! Sanju, ¿verdad? ¿Buscas un PDF perdido? Aquí abajo se pierde de todo… Yo no lo tengo, pero conozco a dos tipos idénticos que nunca se ponen de acuerdo. Dicen que viven al otro lado de una madriguera. Ah, y ni se te ocurra decir mi nombre tres veces.",
    analisis: "",
    decorado3d: [],
    decorado: [
      { tipo: "dispensador", x: -430, d: -60 },
      { tipo: "manual", x: 400, d: 40 },
      { tipo: "puerta", pared: "izq", d: 350, texto: "MUERTES|ACCIDENTALES" },
      { tipo: "puerta", pared: "der", d: 560, texto: "TRABAJADORA|SOCIAL" }
    ]
  },
  {
    personaje: "gemelos",
    nombre: "Tweedledum y Tweedledee",
    pelicula: "Alicia en el país de las maravillas",
    anio: 2010,
    npc: { x: -1.5, z: -11, giro: 18, pose: "de pie" },
    saludo: [
      { quien: "Tweedledum", texto: "¡Lo vimos pasar!" },
      { quien: "Tweedledee", texto: "¡No, no lo vimos!" },
      { quien: "Tweedledum", texto: "Se lo llevó alguien que no puede tocar nada sin cortarlo…" },
      { quien: "Tweedledee", texto: "…y que vive solo en un castillo, en lo alto de una colina." }
    ],
    analisis: "",
    decorado3d: [
      { tipo: "mesaTe", x: -2.7, z: -12.2 },
      { tipo: "sonrisa", x: -2.2, y: 2.7, z: -13 }
    ],
    decorado: [
      { tipo: "mesaTe", x: 400, d: 60 },
      { tipo: "sonrisa", x: -330, y: -170, d: 160 },
      { tipo: "reloj", pared: "izq", d: 320 },
      { tipo: "puerta", pared: "der", d: 620, texto: "PAÍS DE LAS|MARAVILLAS" }
    ]
  },
  {
    personaje: "eduardo",
    nombre: "Eduardo",
    pelicula: "Eduardo Manostijeras",
    anio: 1990,
    npc: { x: 1.4, z: -15.5, giro: -15, pose: "de pie" },
    saludo: "Yo… no lo he tocado. Lo habría roto. Lo vi caer al otro lado, al mundo de los muertos. Busca a una novia que sigue esperando… lleva un velo y un anillo.",
    analisis: "",
    decorado3d: [
      { tipo: "seto", x: 2.9, z: -17, giro: -60 },
      { tipo: "seto", x: -2.7, z: -14.6, giro: 70, voltear: true }
    ],
    decorado: [
      { tipo: "seto", x: -420, d: 40 },
      { tipo: "seto", x: 440, d: 320, voltear: true },
      { tipo: "puerta", pared: "izq", d: 600, texto: "PELUQUERÍA|SIN CITA" }
    ]
  },
  {
    personaje: "emily",
    nombre: "Emily",
    pelicula: "La novia cadáver",
    anio: 2005,
    npc: { x: -1.6, z: -20.5, giro: 6, pose: "de pie" },
    saludo: "Lo guardé con cariño, como guardé mi anillo durante tanto tiempo. Pero se lo di a alguien muy leal, que volvió de la muerte por amor a su dueño. Está vigilando un baúl. Si lo despiertas, quizá te deje abrirlo.",
    analisis: "",
    decorado3d: [
      { tipo: "lapida", x: -2.9, z: -22.2, giro: 60 },
      { tipo: "lapida", x: 3.0, z: -21.4, giro: -70, texto: "VICTOR" },
      { tipo: "mariposa", x: -2.2, y: 1.7, z: -20.1 },
      { tipo: "mariposa", x: -1.6, y: 2.1, z: -21.5 },
      { tipo: "mariposa", x: 2.4, y: 1.5, z: -19.5 }
    ],
    decorado: [
      { tipo: "mariposa", x: -210, y: -150, d: 0 },
      { tipo: "mariposa", x: 240, y: -70, d: 180 },
      { tipo: "mariposa", x: -60, y: -280, d: 320 },
      { tipo: "lapida", x: -420, d: 80 },
      { tipo: "lapida", x: 440, d: 360, texto: "VICTOR" },
      { tipo: "puerta", pared: "der", d: 480, texto: "TIERRA DE|LOS MUERTOS" }
    ]
  },
  {
    personaje: "sparky",
    nombre: "Sparky",
    pelicula: "Frankenweenie",
    anio: 2012,
    npc: { x: 0, z: -26, giro: 0, pose: "de pie" },
    saludo: ["¡Guau! Has encontrado la memoria perdida.", "Abre este baúl."],
    // Final: al terminar de hablar, Sparky desaparece, se abre el baúl y sale este mensaje.
    // Pon en "enlace" la dirección del PDF (por ejemplo, un enlace de Google Drive).
    final: {
      titulo: "La memoria perdida",
      texto: "Dentro del baúl estaba lo que buscabas: el trabajo sobre el universo de Tim Burton.",
      boton: "Abrir el PDF",
      enlace: "https://drive.google.com/file/d/1Tg7z24hovvsMOcKmIP3w2k4pmA1W3dfu/view?usp=sharing"
    },
    analisis: "",
    decorado3d: [],
    decorado: []
  }
];
