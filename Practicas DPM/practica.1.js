//1. identifica el output
//Explicación:
//Dentro de la función test(), se declara una nueva variable a = 2 con scope local, por eso imprime 2.
//Fuera de la función, la variable global a sigue siendo 1, y por eso imprime 1.
console.log("\n=== Ejercicio 1 ===");
let a = 1;

function test() {
    let a = 2;
    console.log(a); // imprime 2
}
test();
console.log(a); // imprime 1


//2. identifica el error
//Explicación:
//Dentro del bloque if, se declara una nueva variable x = 20 con scope local, por eso imprime 20.
//Fuera del bloque if, la variable global x sigue siendo 10, y por eso imprime 10.
console.log("\n=== Ejercicio 2 ===");
const x = 10;
if (true){
    const x = 20;
    console.log(x); // imprime 20
}
console.log(x); // imprime 10


//3. Scope en loops 
//Explicación:
//Con var, la variable i no tiene scope de bloque, y cuando se ejecuta setTimeout, el valor final de i es 3. Por eso se repite 3 tres veces.
//Con let, cada iteración del bucle crea una nueva variable j con su propio scope, lo que permite que setTimeout recuerde el valor correcto en cada vuelta: 0, 1, 2.
console.log("\n=== Ejercicio 3 ===");

for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100);
}
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log(j), 100);
}