function buildBrand(field,no_value) {
if (no_value==undefined) {no_value = 'Todos';}
var aa = document.getElementById(field);
aa.length=0;
selection(field,0,no_value,0,'Todos',2,'JVC',1,'SONY');
}
function selectModel(field,field2,field3,no_value) {
if (no_value==undefined) {no_value = 'Todos';}
var bb = document.getElementById(field2);
bb.length=0;
var val = document.getElementById(field).value;
if (val == '0') {selection(field2,0,no_value);}
else if (val == '1') {selection(field2,0,no_value,1,'SVO-5800P',4,'k 1',2,'xxx ccc');}
else if (val == '2') {selection(field2,0,no_value,3,'Agregado abajo de 1');}
else {selection(field2,'0',no_value)};
bb.selectedIndex=0;
if (document.getElementById(field3)) {selectSerie(field,field2,field3);}
}
function selectSerie(field,field2,field3,no_value) {
if (no_value==undefined) {no_value = 'Todos';}
var cc = document.getElementById(field3);
cc.length=0;
var val = document.getElementById(field).value;
var val2 = document.getElementById(field2).value;
if (val == '0' && val2 == '0') {selection(field3,'0',no_value);}
else if (val == '2' && val2 == '3') {selection(field3,0,no_value,1,'Agregado abajo de 2');}
else selection(field3,'0',no_value);
cc.selectedIndex=0;
}
