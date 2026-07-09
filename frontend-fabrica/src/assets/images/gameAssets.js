import escenario from './backgrounds/esenario.png'
import pantallaPrincipal from './backgrounds/Pantalla principal del juego.png'
import pantallaLobby from './backgrounds/Pantalla_loby.png'
import pantallaFinal from './backgrounds/Pantalla_final.png'
import modoA from './backgrounds/ModoA.png'
import modoB from './backgrounds/ModoB.png'
import historia1 from './backgrounds/Historia1.png'
import historia2 from './backgrounds/Historia2.png'
import historia3 from './backgrounds/Historia3.png'
import historia4 from './backgrounds/Historia4.png'
import historia5 from './backgrounds/Historia5.png'
import historia6 from './backgrounds/Historia6.png'
import historia7 from './backgrounds/Historia7.png'
import historia8 from './backgrounds/Historia8.png'
import maquinaFiguras from './backgrounds/Maquina_Figuras.png'
import secuenciaNumerica from './backgrounds/Secuenca_numerica.png'
import setUbicacionFiguras from './backgrounds/Set_Ubicacion_de_figuras.png'
import dogMichi from './characters/Dog-Michi.png'
import gataMichi from './characters/Gata-Michi.png'
import gatoMichi from './characters/Gato-Michi.png'
import gatoMichiCelebrando from './characters/Gato-Michi-festajando.png'
import gatoMichiPensando from './characters/Gato-Michi-pensando.png'
import piezaCirculoRojo from './patterns/Pieza_circulo_rojo.png'
import piezaCuadradoAzul from './patterns/Pieza_cuadrado_azul.png'
import piezaEstrellaVerde from './patterns/Pieza_estrella_verde.png'
import piezaIncognito from './patterns/Pieza_incognito.png'
import piezaNumero0 from './patterns/Pieza_Numero_0.png'
import piezaNumero1 from './patterns/Pieza_Numero_1.png'
import piezaNumero2 from './patterns/Pieza_Numero_2.png'
import piezaNumero3 from './patterns/Pieza_Numero_3.png'
import piezaNumero4 from './patterns/Pieza_Numero_4.png'
import piezaNumero5 from './patterns/Pieza_Numero_5.png'
import piezaTrianguloAmarillo from './patterns/Pieza_Triangulo_amarillo.png'
import botonCrearPatron from './ui/boton_crear_patron.png'
import botonEmpezar from './ui/boton_empezar.png'
import botonProbar from './ui/boton_probar.png'
import botonReintentar from './ui/boton_reitentar.png'
import botonRemover from './ui/boton_remover.png'
import botonSalir from './ui/boton_Salir.png'
import botonSaltar from './ui/boton_saltar.png'
import botonSiguiente from './ui/boton_siguiente.png'
import decoracionFigura from './ui/Decoracion_figura.png'
import decoracionSecuencia from './ui/decoracion_secuencia.png'
import decoracionVistoCorrecto from './ui/decoracion_visto_correcto.png'
import iconoCorrecto from './ui/Icono_correcto.png'
import iconoIncorrecto from './ui/Icono_incorrecto.png'
import iconoReproduccionHistoria from './ui/Icono_reproduccion_historia.png'
import iconoFacil from './ui/icono-facil.png'
import iconoMedio from './ui/icono-medio.png'
import iconoPro from './ui/icono-pro.png'
import rangoEdad from './ui/rango-edad.png'
import cap01 from './ui/CAP-01.png'
import cap02 from './ui/CAP-02.png'
import cap03 from './ui/CAP-03.png'
import cap04 from './ui/CAP-04.png'
import cap05 from './ui/CAP-05.png'
import cap06 from './ui/CAP-06.png'
import cap07 from './ui/CAP-07.png'
import cap08 from './ui/CAP-08.png'
import cap09 from './ui/CAP-09.png'
import cap10 from './ui/CAP-10.png'
import cap11 from './ui/CAP-11.png'
import cap12 from './ui/CAP-12.png'

export const backgrounds = {
  escenario,
  pantallaPrincipal,
  pantallaLobby,
  pantallaFinal,
  modoA,
  modoB,
  maquinaFiguras,
  secuenciaNumerica,
  setUbicacionFiguras,
}

export const storySlides = [
  {
    id: 'factory',
    title: 'La fabrica despierta',
    text: 'Las maquinas preparan patrones con colores, figuras y numeros.',
    image: historia1,
  },
  {
    id: 'machines',
    title: 'Algo falla en la cinta',
    text: 'Algunas piezas desaparecieron y los patrones quedaron incompletos.',
    image: historia2,
  },
  {
    id: 'michi',
    title: 'Llega Michi Money',
    text: 'Michi Money usa logica para descubrir que pieza sigue.',
    image: historia3,
  },
  {
    id: 'team',
    title: 'El equipo esta listo',
    text: 'Nina Logica y Toby Turbo ayudan a revisar cada secuencia.',
    image: historia4,
  },
  {
    id: 'figures',
    title: 'Figuras en movimiento',
    text: 'Circulos, cuadrados y triangulos entran a la cinta transportadora.',
    image: historia5,
  },
  {
    id: 'numbers',
    title: 'Numeros que se repiten',
    text: 'La fabrica tambien crea secuencias numericas para entrenar la mente.',
    image: historia6,
  },
  {
    id: 'challenge',
    title: 'El reto comienza',
    text: 'Cada espacio vacio necesita una pieza correcta para continuar.',
    image: historia7,
  },
  {
    id: 'ready',
    title: 'Equipo preparado',
    text: 'Michi Money, la gata y el perro ya estan listos para ayudarte.',
    image: historia8,
  },
]

export const characters = {
  michi: {
    idle: gatoMichi,
    thinking: gatoMichiPensando,
    success: gatoMichiCelebrando,
    error: gatoMichiPensando,
  },
  gata: {
    idle: gataMichi,
    thinking: gataMichi,
    success: gataMichi,
    error: gataMichi,
  },
  perro: {
    idle: dogMichi,
    thinking: dogMichi,
    success: dogMichi,
    error: dogMichi,
  },
}

export const patternImages = {
  redCircle: piezaCirculoRojo,
  blueSquare: piezaCuadradoAzul,
  yellowTriangle: piezaTrianguloAmarillo,
  greenStar: piezaEstrellaVerde,
  incognito: piezaIncognito,
  0: piezaNumero0,
  1: piezaNumero1,
  2: piezaNumero2,
  3: piezaNumero3,
  4: piezaNumero4,
  5: piezaNumero5,
}

export const uiImages = {
  botonCrearPatron,
  botonEmpezar,
  botonProbar,
  botonReintentar,
  botonRemover,
  botonSalir,
  botonSaltar,
  botonSiguiente,
  decoracionFigura,
  decoracionSecuencia,
  decoracionVistoCorrecto,
  iconoCorrecto,
  iconoIncorrecto,
  iconoReproduccionHistoria,
  iconoFacil,
  iconoMedio,
  iconoPro,
  rangoEdad,
  capLevelImages: [cap01, cap02, cap03, cap04, cap05, cap06, cap07, cap08, cap09, cap10, cap11, cap12],
}
