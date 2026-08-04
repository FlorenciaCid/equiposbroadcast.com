function buildCategory(field,no_value) {
if (no_value==undefined) {no_value = 'Todos';}
var aa = document.getElementById(field);
aa.length=0;
selection(field,0,no_value,4,'AUDIO',5,'AUTOMATIZACION TV',9,'CASETES Y ALMACENAMIENTO',19,'SWITCHERS');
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
