// San Silvestre Salmantina · domingo 27 dic 2026 · 12:00 (carrera D, 9.700 m). Horario y recorrido oficiales de la 42ª edición.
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
 ["1","Salida y tapón","3:50-3:52","Hay mucha gente: no hagas eses ni gastes en adelantar. Como mucho 3:52.","hold"],
 ["2-7","Crucero","3:45-3:48","Tu ritmo. Relajado y con cadencia alta. En las cuestas del casco histórico manda el esfuerzo, no el reloj.","steady"],
 ["8-9","Apretar hasta meta","3:40-3:44","Desde el km 8 vacía lo que quede. Los últimos 300 m, a tope.","send"]
];
var segs=[[1,'hold'],[6,'steady'],[2.7,'send']];
var warns=[
 "Tu carrera sale a las 12:00. A las 11:00, 11:20 y 11:40 salen las de los niños: no te confundas de hora.",
 "Salir rápido (tu vicio): en la 10K de la Guardia Civil saliste a 3:33 y lo pagaste del km 7 al 10. Aquí, el km 1 como mucho a 3:52.",
 "Más de 6.000 corredores en una sola salida: entra pronto en tu cajón y no gastes energía adelantando en el primer km.",
 "Recorrido nuevo, al revés del habitual: subida por la calle San Pablo, vuelta por dentro de la Plaza Mayor, giros y piedra. Si ha helado o llovido, cuidado con el suelo.",
 "Diciembre: frío. Calienta con ropa de abrigo y quítatela justo antes de entrar al cajón.",
 "No estrenes nada: ni zapatillas, ni desayuno, ni geles."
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
 readout:"<b>La clave:</b> no salir rápido. Con miles de corredores, el primer km se va solo a 3:35 si te dejas llevar. Km 1 como mucho a 3:52, del 2 al 7 de crucero a 3:45-3:48 y desde el km 8 aprieta. Así llegas entero al final en vez de ir perdiendo como en la 10K de octubre.",
 objective:"~36:30",
 objectiveNote:"9,7 km a unos 3:46/km de media. Tu referencia: 38:04 al paso por el km 10 en la 10K de la Guardia Civil, saliendo demasiado rápido y en plena recuperación. El recorrido nuevo tiene cuestas y piedra: si te vas a 37:00, sigue siendo muy buena carrera.",
 terrainNote:"Salida y meta en el paseo de San Antonio. Por Canalejas y Rector Esperabé, subida por San Pablo, Rúa Mayor, catedrales y Tentenecio, vuelta por dentro de la Plaza Mayor y calle Toro. No hay perfil ni GPX oficial: la línea plana de arriba es solo un dibujo.",
 jumps:[["Salida",0],["Km 5",5],["Km 8",8],["Meta",9.7]],
 days:days, zones:zones, segs:segs, warns:warns,
 raceDay:{pre:pre,dur:dur,post:post,
   tactic:"Entra al cajón con 10 minutos de margen. <b>Km 1 a 3:50-3:52</b> aunque te adelanten, <b>crucero a 3:46</b> hasta el km 7 y <b>desde el km 8, todo</b>. Mira el reloj en cada km los primeros 3; luego corre por sensaciones."}
});
})();
