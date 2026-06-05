let display;

/* ================= INIT ================= */

window.onload = function () {

display = document.getElementById("display");

setType("length");

showCalc();

resizeText();

};

/* ================= AUTO RESIZE ================= */

function resizeText(){

const length = display.value.length;

if(length <= 10){

display.style.fontSize = "42px";

}
else if(length <= 15){

display.style.fontSize = "34px";

}
else if(length <= 20){

display.style.fontSize = "28px";

}
else if(length <= 28){

display.style.fontSize = "22px";

}
else{

display.style.fontSize = "18px";

}

}

/* ================= ADD ================= */

function add(value){

display.value += value;

resizeText();

}

/* ================= CLEAR ================= */

function clr(){

display.value = "";

resizeText();

}

/* ================= BACKSPACE ================= */

function backspace(){

display.value =
display.value.slice(0,-1);

resizeText();

}

/* ================= CALCULATE ================= */

function calc(){

try{

display.value = eval(display.value);

resizeText();

}
catch{

display.value = "Error";

}

}

/* ================= SCREEN SWITCH ================= */

function showCalc(){

document.getElementById("calc")
.classList.remove("hidden");

document.getElementById("conv")
.classList.add("hidden");

}

function showConv(){

document.getElementById("conv")
.classList.remove("hidden");

document.getElementById("calc")
.classList.add("hidden");

}

/* ================= CONVERTER DATA ================= */

const data = {

length:{
mm:0.001,
cm:0.01,
m:1,
km:1000,
inch:0.0254,
ft:0.3048,
yard:0.9144,
mile:1609.34
},

mass:{
mg:0.001,
g:1,
kg:1000,
lb:453.592
},

speed:{
"m/s":1,
"km/h":0.277778,
mph:0.44704
},

time:{
sec:1,
min:60,
hr:3600,
day:86400
},

data:{
B:1,
KB:1024,
MB:1048576,
GB:1073741824
}

};

/* ================= SET TYPE ================= */

function setType(type){

const from =
document.getElementById("from");

const to =
document.getElementById("to");

from.innerHTML = "";
to.innerHTML = "";

/* TEMPERATURE */

if(type === "temp"){

["C","F","K"].forEach(unit => {

from.innerHTML +=
`<option>${unit}</option>`;

to.innerHTML +=
`<option>${unit}</option>`;

});

return;

}

/* OTHER TYPES */

if(!data[type]) return;

Object.keys(data[type]).forEach(unit => {

from.innerHTML +=
`<option>${unit}</option>`;

to.innerHTML +=
`<option>${unit}</option>`;

});

}

/* ================= CONVERT ================= */

function convert(){

const val =
parseFloat(
document.getElementById("val").value
);

const from =
document.getElementById("from").value;

const to =
document.getElementById("to").value;

const out =
document.getElementById("out");

if(isNaN(val)){

out.innerHTML = "Enter Value";

return;

}

/* TEMPERATURE */

if(["C","F","K"].includes(from)){

let c;

if(from === "C")
c = val;

if(from === "F")
c = (val - 32) * 5 / 9;

if(from === "K")
c = val - 273.15;

let result;

if(to === "C")
result = c;

if(to === "F")
result = (c * 9 / 5) + 32;

if(to === "K")
result = c + 273.15;

out.innerHTML =
result.toFixed(2) + " " + to;

return;

}

/* FIND TYPE */

let type = null;

for(let k in data){

if(data[k][from] !== undefined){

type = k;

break;

}

}

if(!type){

out.innerHTML = "Invalid Unit";

return;

}

/* CONVERT */

const base =
val * data[type][from];

const result =
base / data[type][to];

out.innerHTML =
result.toFixed(2) + " " + to;

}