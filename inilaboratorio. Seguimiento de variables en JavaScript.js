
//Ejercicio 1  - Copiar, no enlazar
let a = 10;
let b = a;
a = 99;

console.log(a); // 99
console.log(b); // 10


//Ejercicio 2 - Triple cadena

let x = 'hello';
let y = x;
let z = y;
x = 'world';
y = 'changed';

console.log(x); // world
console.log(y); // changed
console.log(z); // hello


//Ejercicio 3 - Autorreferenciación

let num = 3;
num = num + num;
num = num * num;

console.log(num); // 36


//Ejercicio 4 - El intercambio fallido

let a = 'first';
let b = 'second';
a = b;
b = a;

console.log(a); // second
console.log(b); // second


//Ejercicio 5 - const no significa "conectado"

const original = 42;
let copy = original;
copy = copy + 8;

console.log(original); // 42
console.log(copy);     // 50


//Ejercicio 6 - ¿Dónde se estrella?

const x = 100;
let y = x;
y = 200;
x = 300;

console.log(x); // TypeError: Assignment to constant variable.
console.log(y); // No llega a ejecutarse


//Ejercicio 7 - Cadena de coerción de tipos

let value = '5';
value = value + 2;
value = value - 1;

console.log(value);        // 51
console.log(typeof value); // Number


//Ejercicio 8 - Instantánea en el tiempo

let price = 100;
let discount = 20;
let finalPrice = price - discount;

price = 200;
discount = 50;

console.log(finalPrice); // 80


//Ejercicio 9 - La cadena de reasignación

let a = 1;
let b = 2;
let c = 3;

a = b;
b = c;
c = a;

console.log(a); // 2
console.log(b); // 3
console.log(c); // 2


//Ejercicio 10 - La huella definitiva

let x = 10;
let y = 20;
let z = 0;

z = x; //10
x = y; //20
y = z; //10

let result = '';

if (x > y) {
  result = result + x;
  x = x - y;
} else {
  result = result + y;
  y = y - x;
}

result = result + '_' + x + '_' + y;

console.log(result); // 20_10_10
console.log(x);      // 10
console.log(y);      // 10
console.log(z);      // 10

