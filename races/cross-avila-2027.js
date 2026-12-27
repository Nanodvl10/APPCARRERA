// Cross Ciudad de Ávila "Memorial José Soriano" · domingo 17 ene 2027 · 11:00 · Parque de El Soto (8 km de cross).
// Aún sin inscribir: Rubén no ha decidido si la corre. Datos de la web del organizador revisados el 24 dic 2026; confirma hora y vueltas cuando publiquen el horario.
(function(){
var W=["04:50 Café","Café con leche.",["hc"]];
var T=["12:00 Almuerzo","Bocadillo de pan con jamón cocido o pavo y queso + yogur griego + manzana.",["hc","pr","fi"]];
var MER=["18:00 Merienda","Yogur griego con miel, o un plátano con un puñado de frutos secos.",["hc","pr","gr"]];
var MAC={suave:"~2.600 kcal · HC 340 g · Prot 130 g · Grasa 80 g",medio:"~3.000 kcal · HC 400 g · Prot 135 g · Grasa 85 g",carga:"~2.900 kcal · HC 430 g · Prot 125 g · Grasa 60 g"};
var days=[
 {w:"SEMANA DE CARRERA · 10-17 ene"},
 {d:10,m:"dom",ent:"Entreno según tu plan de Runna",type:"medio",mac:"Solo la cena: empieza el plan",menu:[
   ["21:00 Cena","Pollo al horno (contramuslos) con patatas + crema de calabacín + yogur. Haz el doble: es la comida del lunes.",["hc","pr","fi"]]]},
 {d:11,m:"lun",ent:"Entreno según tu plan de Runna",type:"medio",mac:MAC.medio,menu:[W,T,
   ["15:15 Comida","Sobras del pollo con patatas de anoche + yogur.",["hc","pr"]],MER,
   ["21:00 Cena","Lentejas con chorizo, con la cebolla, zanahoria y pimiento triturados en el caldo (sin tomate) + pan. Haz el doble para mañana.",["hc","pr","fi"]]]},
 {d:12,m:"mar",ent:"Entreno según tu plan de Runna",type:"medio",mac:MAC.medio,menu:[W,T,
   ["15:15 Comida","Sobras de las lentejas de anoche + yogur.",["hc","pr","fi"]],MER,
   ["21:00 Cena","Merluza en air fryer con patatas + crema de calabaza + pan.",["pr","hc","fi"]]]},
 {d:13,m:"mie",ent:"Entreno según tu plan de Runna",type:"medio",mac:MAC.medio,menu:[W,T,
   ["15:15 Comida","Espaguetis carbonara (bacon, huevo y queso; 15 min) + fruta.",["hc","pr","gr"]],MER,
   ["21:00 Cena","Tortilla de patatas + crema de calabacín + pan. Guarda un trozo para el bocadillo de mañana.",["pr","hc","fi"]]],
   tip:"Hoy cierra la inscripción del cross (si no se llena antes: cupo de 600). Si vas, apúntate antes de que acabe el día."},
 {d:14,m:"jue",ent:"Entreno según tu plan de Runna",type:"medio",mac:MAC.medio,menu:[W,
   ["12:00 Almuerzo","Bocadillo con el trozo de tortilla de anoche + yogur griego + manzana.",["hc","pr"]],
   ["15:15 Comida","Macarrones con pollo y nata + fruta.",["hc","pr","gr"]],MER,
   ["21:00 Cena","Lomo en air fryer con patatas + crema de calabaza + pan. Haz el doble de lomo para mañana.",["pr","hc","fi"]]]},
 {d:15,m:"vie",ent:"Descanso o rodaje suave según Runna",type:"suave",mac:MAC.suave,menu:[W,T,
   ["15:15 Comida","Sobras del lomo con arroz blanco + yogur.",["hc","pr"]],MER,
   ["21:00 Cena","Gallo en air fryer con puré de patata + pan blanco + yogur.",["pr","hc"]]],
   tip:"Desde hoy, nada de legumbre, cremas de verdura ni pan integral: menos fibra para el domingo."},
 {d:16,m:"sab",ent:"Víspera · suave según Runna",type:"carga",mac:MAC.carga,menu:[
   ["09:30 Desayuno","Café con leche + tostadas de pan blanco con miel y jamón cocido + plátano.",["hc","pr"]],
   ["14:30 Comida","Espaguetis con pechuga a la plancha y un chorrito de aceite + pan blanco + yogur.",["hc","pr"]],
   ["18:00 Merienda","Tostada de pan blanco con miel, o un plátano.",["hc"]],
   ["20:30 Cena","Arroz blanco con pavo a la plancha + yogur griego. Café descafeinado.",["hc","pr"]]],
   tip:"Si vas a Ávila hoy, el dorsal se recoge en el Hotel 4 Postes. Si no, mañana en El Soto hasta 30 minutos antes de la salida. Deja preparadas la ropa, las zapatillas y una muda seca."},
 {d:17,m:"dom",ent:"CROSS CIUDAD DE ÁVILA · 11:00",type:"carrera",race:1}
];
var zones=[
 ["1","Salida a lo ancho","3:55-4:00","En cross todo el mundo sale a tope. Colócate y no gastes en adelantar en las primeras curvas.","hold"],
 ["2-6","Crucero","3:56-4:00","Por esfuerzo, no por reloj: hierba, barro, curvas y troncos frenan. Pasos cortos en las curvas y relanza al salir.","steady"],
 ["7-8","Última vuelta","3:50-3:55","Ve cazando corredores. Los últimos 500 m, todo.","send"]
];
var segs=[[1,'hold'],[5,'steady'],[2,'send']];
var warns=[
 "Es cross, no asfalto: hierba, tierra y barro, con muchas curvas. En otras ediciones pusieron troncos atravesados en el circuito.",
 "Zapatillas: las de trail (Tomir o Prodigio Pro). Las Mach X3 de asfalto patinan en hierba mojada.",
 "Enero en Ávila: hace mucho frío. En 2026 hubo nieve y hielo y tuvieron que acortar el circuito. Mira la previsión el sábado.",
 "No repitas la salida de la Guardia Civil: la salida de un cross es muy rápida y luego se paga en la segunda vuelta.",
 "Desde Salamanca son unos 100 km por la A-50, cerca de 1 h 15 min. Sal con margen para el dorsal y el calentamiento.",
 "Tras carreras exigentes te entran ganas de ir al baño: localiza el baño de meta antes de salir y toma la leche sin lactosa esa mañana.",
 "Hora, vueltas y horario por categorías: confírmalos en la web del organizador cuando lo publiquen."
];
var pre=[["07:30 · desayuno","Café con leche sin lactosa + 2 tostadas de pan blanco con miel y jamón cocido + 1 plátano. Lo de la San Silvestre, con menos lácteo.",0],
 ["08:45 · salida hacia Ávila","Unos 1 h 15 min en coche. Lleva agua, medio plátano, ropa de abrigo y una muda seca.",0],
 ["10:00 · llegada y dorsal","Recógelo en El Soto (hasta 30 minutos antes). Medio plátano y agua a sorbos.",0],
 ["10:30 · calentamiento","Primero, el baño. Luego 15 minutos suaves por el circuito para ver curvas, barro y troncos, y 3-4 progresivos cortos.",0],
 ["10:50 · a la salida","Abrigado hasta el último momento. Delante, pero no en primera fila.",0]];
var dur=[["Avituallamiento","Son unos 32 minutos: no necesitas gel ni agua.",1]];
var post=[["Nada más acabar","Agua y algo de comer. Sigue andando o trotando suave 5-10 minutos antes de parar, y ponte ropa seca enseguida.",0],
 ["12:00","Batido de leche, plátano y cacao.",0],
 ["14:30 Comida","Comida de recuperación con hidrato y proteína: pasta, arroz o patatas con carne.",0],
 ["Cena","Normal.",0]];
var DORSAL="Sábado 16 en el Hotel 4 Postes, o el domingo en el Parque de El Soto hasta 30 minutos antes de la salida.";
window.registerRace({
 id:"cross-avila-2027",
 tempId:"cross-avila-2027",
 name:"Cross Ciudad de Ávila",
 nameHTML:'Cross Ciudad <span class="devil">de Ávila</span>',
 kind:"Cross",
 subtitle:"Ávila · parque de El Soto",
 date:"2027-01-17", time:"11:00",
 planStart:"2027-01-10",
 km:"8", dplus:"llano", dist:"8 km", gain:"casi llano", estimate:"~32:00", totalKm:8,
 avisos:[
  {desde:"2026-12-27T00:00",hasta:"2027-01-01T00:00",t:"Cross de Ávila: según el organizador, hasta el 31 dic cuesta 10 €; luego 15 €.",x:"Inscripción en orycronsport.com. Aún no sabes si irás: si te ves, apúntate antes del 1 de enero."},
  {desde:"2027-01-01T00:00",hasta:"2027-01-14T00:00",t:"Cross de Ávila: la inscripción cierra el miércoles 13 de enero (15 €).",x:"En orycronsport.com. Cupo de 600 en la absoluta: puede cerrar antes."},
  {desde:"2027-01-16T00:00",hasta:"2027-01-17T11:00",t:"Dorsal del cross: hoy en el Hotel 4 Postes, o mañana en El Soto hasta 30 minutos antes.",x:DORSAL}
 ],
 readout:"<b>La clave:</b> es un cross, así que manda el esfuerzo y no el reloj. La salida es a lo ancho y muy rápida: colócate en la primera curva sin pelearte. Ve a crucero por sensaciones y guarda la última vuelta para ir cazando gente. Calcula unos 10-15 segundos por km más lento que en asfalto.",
 objective:"~31:30&ndash;32:30",
 objectiveNote:"8 km a unos 3:56-4:04/km. Tu referencia: 36:01 en la San Silvestre (3:43/km en asfalto). En cross, con hierba, curvas y barro, se pierde algo de ritmo. En 2026 el ganador hizo 24:10 en unos 7,5 km con hielo. La predicción de la app sale de tus carreras de asfalto y no cuenta con el terreno de cross: tómala como techo. Aún no sabes si la correrás: la inscripción cierra el 13 de enero.",
 terrainNote:"Circuito de tierra y hierba en el parque de El Soto, casi llano, con muchas curvas y contracurvas. Se dan varias vueltas: en 2026 fueron tres. No hay GPX oficial: la línea de arriba es solo un dibujo.",
 jumps:[["Salida",0],["Km 4",4],["Última vuelta",6],["Meta",8]],
 days:days, zones:zones, segs:segs, warns:warns,
 gear:["Dorsal e imperdibles","Zapatillas de trail (Tomir o Prodigio)","Ropa de abrigo para antes y después","Muda seca y toalla","Bolsa para las zapatillas con barro","Agua y medio plátano","DNI o justificante de inscripción"],
 raceDay:{pre:pre,dur:dur,post:post,
   tactic:"Sal <b>controlado</b> en el km 1 (3:55-4:00) aunque te pasen. <b>Crucero por sensaciones</b> hasta el km 6, cuidando curvas y troncos. En la <b>última vuelta</b>, ve a por los de delante, y los últimos 500 m a tope."}
});
})();
