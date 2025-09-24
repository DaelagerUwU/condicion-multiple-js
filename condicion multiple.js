// Actividad práctica.
// Consigna:
// 1. Crear un menú de materias usando primero if – else if – else.
// 2. Luego reescribir el mismo menú usando switch.
// 3. Debe permitir:
// o Elegir entre 5 materias.
// o Mostrar un mensaje distinto por cada una.
// o Salir con la opción "0".
// o Indicar error si la opción no existe.

// Desafío extra:
//  Permitir que el usuario cambie de materia las veces que quiera (bucle do...while).
//  Agregar una opción especial que muestre todas las materias disponibles.

let materia;
do {
    materia = prompt("Elige una materia:\n1. Matemáticas\n2. Historia\n3. Ciencias\n4. Literatura\n5. Arte\n0. Salir\n6. Mostrar todas las materias");
    // Usando if - else if - else
    if (materia === "1") {
        console.log("Has elegido Matemáticas.");
    }
    else if (materia === "2") {
        console.log("Has elegido Historia.");
    }
    else if (materia === "3") {
        console.log("Has elegido Ciencias.");
    }
    else if (materia === "4") {
        console.log("Has elegido Literatura.");
    }
    else if (materia === "5") {
        console.log("Has elegido Arte.");
    }
    else if (materia === "6") {
        console.log("Materias disponibles: Matemáticas, Historia, Ciencias, Literatura, Arte.");
    }
    else if (materia === "0") {
        console.log("Saliendo del menú.");
    }
    else {
        console.log("Opción no válida. Por favor, elige una opción del menú.");
    }
} while (materia !== "0");
