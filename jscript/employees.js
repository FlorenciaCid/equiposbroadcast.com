function buildDepartments(field) {
var aa = document.getElementById(field);
aa.length=0;
selection(field,0,'Todos',0,'root');
}
function selectEmployee(field,field2,field3) {
var bb = document.getElementById(field2);
bb.length=0;
var val = document.getElementById(field).value;
if (val == '0') {selection(field2,0,'Todos');}
else {selection(field2,'0','Todos')};
bb.selectedIndex=0;
}
