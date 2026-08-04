function buildCategory(field,no_value) {
if (no_value==undefined) {no_value = 'Todos';}
var aa = document.getElementById(field);
aa.length=0;
selection(field,0,no_value,0,'Todos',4,'AUDIO',5,'AUTOMATIZACION TV',6,'CABLES Y ACCESORIOS',7,'CAJAS Y BOLSAS',8,'CAMARAS',9,'CASETES Y ALMACENAMIENTO',10,'COMPUTADORAS Y SOFTWARE',11,'CONSOLAS, RACKS, ETC',12,'DISPLAYS  Y MONITORES',13,'EDITORES DE VIDEO',14,'EQUIPOS DE OTRAS NORMAS',15,'LUCES ',16,'MONITOREO DE SEÑALES',17,'MOVILES Y APOYOS',24,'OTROS',18,'SISTEMAS INTEGRADOS',19,'SWITCHERS',20,'TELECINE',21,'TRIPODES, LENTES Y SOPORTES',22,'VCR – VTR  GRABADORAS, EDITORAS Y PLAYERS',23,'VIDEOCAMARAS');
}
function selectSubcategory(field,field2,field3,no_value) {
if (no_value==undefined) {no_value = 'Todos';}
var bb = document.getElementById(field2);
bb.length=0;
var val = document.getElementById(field).value;
if (val == '0') {selection(field2,0,no_value);}
else {selection(field2,'0',no_value)};
bb.selectedIndex=0;
if (document.getElementById(field3)) {selectSub1(field,field2,field3);}
}
function selectSub1(field,field2,field3,no_value) {
if (no_value==undefined) {no_value = 'Todos';}
var cc = document.getElementById(field3);
cc.length=0;
var val = document.getElementById(field).value;
var val2 = document.getElementById(field2).value;
if (val == '0' && val2 == '0') {selection(field3,'0',no_value);}
else selection(field3,'0',no_value);
cc.selectedIndex=0;
}
