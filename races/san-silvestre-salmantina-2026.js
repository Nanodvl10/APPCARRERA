// San Silvestre Salmantina · domingo 27 dic 2026 · 12:00 (9.700 m). Carrera ya corrida: trae su resultado y los parciales del reloj.
(function(){
var W=["04:50 Café","Café con leche.",["hc"]];
var T=["12:00 Almuerzo","Bocadillo de pan con jamón cocido o pavo y queso + yogur griego + manzana.",["hc","pr","fi"]];
var MER=["18:00 Merienda","Yogur griego con miel, o un plátano con un puñado de frutos secos.",["hc","pr","gr"]];
var MAC={suave:"~2.600 kcal · HC 340 g · Prot 130 g · Grasa 80 g",medio:"~3.000 kcal · HC 400 g · Prot 135 g · Grasa 85 g",carga:"~2.900 kcal · HC 450 g · Prot 120 g · Grasa 60 g",libre:"Día con comida libre: sin contar la comida familiar"};
var days=[
 {w:"SEMANA DE CARRERA · 20-27 dic"},
 {d:20,m:"dom",ent:"Entreno según tu plan de Runna",type:"medio",mac:"Solo la cena: empieza el plan",menu:[
   ["21:00 Cena","Arroz con pollo (contramuslos, sin tomate) + crema de calabacín + yogur. Haz el doble: es la comida del lunes.",["hc","pr","fi"]]]},
 {d:21,m:"lun",ent:"Entreno según tu plan de Runna",type:"medio",mac:MAC.medio,menu:[W,T,
   ["15:15 Comida","Sobras del arroz con pollo de anoche + yogur.",["hc","pr"]],MER,
   ["21:00 Cena","Gallo en air fryer con patatas + crema de calabaza + pan.",["pr","hc","fi"]]]},
 {d:22,m:"mar",ent:"Entreno según tu plan de Runna",type:"medio",mac:MAC.medio,menu:[W,T,
   ["15:15 Comida","Espaguetis carbonara (bacon, huevo y queso; 15 min) + fruta.",["hc","pr","gr"]],MER,
   ["21:00 Cena","Lentejas con chorizo, con la cebolla, zanahoria y pimiento triturados en el caldo (sin tomate) + pan. Haz el doble para mañana.",["hc","pr","fi"]]]},
 {d:23,m:"mie",ent:"Entreno según tu plan de Runna",type:"medio",mac:MAC.medio,menu:[W,T,
   ["15:15 Comida","Sobras de las lentejas de anoche + yogur.",["hc","pr","fi"]],MER,
   ["21:00 Cena","Tortilla de patatas + crema de calabacín + pan. Guarda un trozo de tortilla para el bocadillo de mañana.",["pr","hc","fi"]]]},
 {d:24,m:"jue",ent:"Descanso",type:"suave",mac:MAC.suave,menu:[W,
   ["12:00 Almuerzo","Bocadillo con el trozo de tortilla de anoche + yogur griego + manzana.",["hc","pr"]],
   ["15:15 Comida","Ñoquis con salsa de queso y jamón cocido (nata y queso rallado) + fruta.",["hc","pr","gr"]],MER,
   ["Cena · Nochebuena","Libre: come normal, con pan o patata, sin pasarte con la grasa ni con el alcohol. Bebe agua.",["hc","pr"]]],
   tip:"Hoy puedes recoger el dorsal de 10:00 a 14:00 en el Colegio San Estanislao de Kostka (entrada por la calle Vergara). La cena va fuera del plan: disfruta sin pasarte."},
 {d:25,m:"vie",ent:"Rodaje fácil 6 km",type:"medio",mac:MAC.libre,menu:[
   ["09:00 Desayuno","Antes del rodaje: café con leche + 1 tostada con miel. Al volver, un plátano o un yogur.",["hc"]],
   ["Comida · Navidad","Libre: come de lo que haya, con hidrato (pan, patata, arroz o pasta) y sin pasarte con la grasa.",["hc","pr"]],
   ["18:00 Merienda","Yogur griego con miel.",["pr","hc"]],
   ["21:00 Cena","Sopa de fideos + tortilla francesa + yogur. Ligero después de la comida de Navidad.",["hc","pr"]]],
   tip:"Haz el rodaje por la mañana, antes de la comida de Navidad. Hoy no se entregan dorsales."},
 {d:26,m:"sab",ent:"Víspera · suave según Runna",type:"carga",mac:MAC.carga,menu:[
   ["09:30 Desayuno","Café con leche + tostadas de pan blanco con miel y jamón cocido + plátano.",["hc","pr"]],
   ["14:30 Comida","Espaguetis con pechuga a la plancha y un chorrito de aceite + pan blanco + yogur.",["hc","pr"]],
   ["18:00 Merienda","Tostada de pan blanco con miel, o un plátano.",["hc"]],
   ["20:30 Cena","Merluza a la plancha con puré de patata + yogur. Café descafeinado.",["pr","hc"]]],
   tip:"Último día para el dorsal: de 10:00 a 14:00 y de 17:00 a 20:00. Nada de cremas de verdura, legumbre ni pan integral. Cena pronto y deja la ropa y el dorsal preparados."},
 {d:27,m:"dom",ent:"SAN SILVESTRE SALMANTINA · 12:00",type:"carrera",race:1}
];
var zones=[
 ["1","Real","3:52","Salida justo al ritmo del plan, sin dejarte llevar por la masa.","hold"],
 ["2","Real","3:56","El km más lento: atasco de gente y primeras cuestas del casco histórico.","hold"],
 ["3","Real","3:43","Te colocas a tu ritmo de crucero.","steady"],
 ["4","Real","3:45","Crucero clavado.","steady"],
 ["5","Real","3:49","Pequeño bajón (cuestas y piedra).","steady"],
 ["6","Real","3:43","Vuelves a tu ritmo.","steady"],
 ["7","Real","3:38","El km más rápido antes del final.","send"],
 ["8","Real","3:47","Aquí tocaba apretar y aflojaste: el km mental.","steady"],
 ["9","Real","3:43","Recuperas el ritmo.","send"],
 ["10","Final","3:27","Últimos 570 m del reloj a 3:27: te sobraba gasolina.","send"]
];
var segs=[[2,'hold'],[4,'steady'],[1,'send'],[1,'steady'],[1.7,'send']];
var warns=[
 "Para la próxima: empieza a apretar en el km 8, no en el último. Te sobró gasolina para unos 20-30 segundos.",
 "Lo que funcionó: salida controlada a 3:52. Repítelo en todas las carreras de asfalto.",
 "Tras carreras exigentes te entran ganas de ir al baño: localiza el baño de meta antes de salir y prueba leche sin lactosa la mañana de carrera."
];
var pre=[["09:00 · desayuno","Café con leche + 2 tostadas de pan blanco con queso fresco y miel + 1 plátano. Lo de siempre, nada nuevo.",0],
 ["11:00 · 1 h antes","Medio plátano y agua a sorbos.",0],
 ["11:30 · calentamiento","10-15 minutos suaves y 3-4 progresivos cortos. Pasa antes por el baño.",0],
 ["11:50 · al cajón","Dentro 10 minutos antes, abrigado hasta el último momento.",0]];
var dur=[["Avituallamiento","Son unos 36 minutos: no necesitas gel. Si hay agua, un sorbo y sigue.",1]];
var post=[["Nada más acabar","Agua y algo de comer: plátano o lo que den en meta. Hay duchas en el pabellón de La Alamedilla de 12:30 a 14:30.",0],
 ["13:00","Batido de leche, plátano y cacao.",0],
 ["14:30 Comida","Lomo con patatas en air fryer + pan. Para recuperar.",0],
 ["Cena","Lo que te apetezca. Toca celebrar con cabeza.",0]];
var DORSAL="Colegio San Estanislao de Kostka, entrada por la calle Vergara. Lleva el DNI o el justificante de inscripción (vale en el móvil).";
window.registerRace({
 id:"san-silvestre-salmantina-2026",
 name:"San Silvestre Salmantina",
 nameHTML:'San Silvestre <span class="devil">Salmantina</span>',
 kind:"Asfalto",
 subtitle:"Salamanca",
 date:"2026-12-27", time:"12:00",
 planStart:"2026-12-20",
 km:"9,7", dplus:"s/d", dist:"9,7 km", gain:"urbano", estimate:"~36:30", totalKm:9.7,
 /* avisos: salen en Inicio mientras estamos entre "desde" y "hasta" */
 avisos:[
  {desde:"2026-12-23T00:00",hasta:"2026-12-23T20:00",t:"Recoge el dorsal: hoy de 10:00 a 14:00 y de 17:00 a 20:00.",x:DORSAL},
  {desde:"2026-12-23T20:00",hasta:"2026-12-24T00:00",t:"Recoge el dorsal mañana de 10:00 a 14:00, o el sábado 26.",x:DORSAL},
  {desde:"2026-12-24T00:00",hasta:"2026-12-24T14:00",t:"Recoge el dorsal hoy de 10:00 a 14:00, o el sábado 26 de 10:00 a 14:00 y de 17:00 a 20:00.",x:DORSAL},
  {desde:"2026-12-24T14:00",hasta:"2026-12-26T00:00",t:"Te queda un día para el dorsal: sábado 26, de 10:00 a 14:00 y de 17:00 a 20:00.",x:DORSAL},
  {desde:"2026-12-26T00:00",hasta:"2026-12-26T20:00",t:"Último día para el dorsal: hoy de 10:00 a 14:00 y de 17:00 a 20:00.",x:DORSAL}
 ],
 resultado:{tiempo:"36:01",puesto:"192º",km:"9,7",notas:"Tiempo oficial (el reloj marcó 35:54 en 9,57 km de GPS). Salida controlada a 3:52 y segunda mitad más rápida que la primera. Final a 3:27: se podía apretar antes."},
 planReadout:"<b>La clave:</b> no salir rápido. Con miles de corredores, el primer km se va solo a 3:35 si te dejas llevar. Km 1 como mucho a 3:52, del 2 al 7 de crucero a 3:45-3:48 y desde el km 8 aprieta. Así llegas entero al final en vez de ir perdiendo como en la 10K de octubre.",
 readout:"<b>Resumen:</b> <b>36:01</b> oficiales en 9,7 km (3:43/km de media), por debajo del objetivo de 36:30. Tu carrera más inteligente: <b>de menos a más</b>. Los 5 primeros km a unos 3:49 de media y el resto a unos 3:41, justo lo que te faltó en la 10K de octubre. Se perdieron unos segundos en el km 2 (3:56, atasco) y en el 8 (3:47), y el final a 3:27 dice que te sobraba gasolina: apretando desde el km 8 rondarías los 35:35. Con este nivel, una 10K por debajo de 37:00 es realista.",
 objective:"36:01 &middot; 192º",
 objectiveNote:"Tiempo oficial en 9,7 km, a 3:43/km. Tu reloj marcó 35:54 en 9,57 km. El objetivo era ~36:30: lo bajaste 29 segundos. Puesto 192º.",
 terrainNote:"Salida y meta en el paseo de San Antonio. Por Canalejas y Rector Esperabé, subida por San Pablo, Rúa Mayor, catedrales y Tentenecio, vuelta por dentro de la Plaza Mayor y calle Toro. No hay perfil ni GPX oficial: la línea plana de arriba es solo un dibujo.",
 jumps:[["Salida",0],["Km 5",5],["Km 8",8],["Meta",9.7]],
 days:days, zones:zones, segs:segs, warns:warns,
 raceDay:{pre:pre,dur:dur,post:post,
   tactic:"Entra al cajón con 10 minutos de margen. <b>Km 1 a 3:50-3:52</b> aunque te adelanten, <b>crucero a 3:46</b> hasta el km 7 y <b>desde el km 8, todo</b>. Mira el reloj en cada km los primeros 3; luego corre por sensaciones."}
});
})();
