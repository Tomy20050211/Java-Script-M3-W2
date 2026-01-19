/*****************************************************
 * gestion_datos.js
 * Consolidación de estructuras de datos en JavaScript
 *****************************************************/

/* ===================================================
   TASK 1 - Creación del objeto de productos
   =================================================== */

// Objeto que almacena los productos
const productos = {
  1: { id: 1, nombre: "Laptop", precio: 1500 },
  2: { id: 2, nombre: "Mouse", precio: 25 },
  3: { id: 3, nombre: "Teclado", precio: 45 }
};

/* ===================================================
   TASK 5 - Validaciones básicas de productos
   =================================================== */

/**
 * Función para validar que un producto tenga
 * id, nombre y precio correctos
 */
const validarProducto = (producto) => {
  return (
    producto.id !== undefined &&
    typeof producto.nombre === "string" &&
    producto.nombre.trim() !== "" &&
    typeof producto.precio === "number" &&
    producto.precio > 0
  );
};

// Validación de todos los productos
console.log("=== Validación de productos ===");
for (const key in productos) {
  if (validarProducto(productos[key])) {
    console.log(`Producto ${key}: válido`);
  } else {
    console.log(`Producto ${key}: inválido`);
  }
}

/* ===================================================
   TASK 2 - Uso de Set.
   =================================================== */

// Creación de un Set con números repetidos
const numeros = new Set([1, 2, 3, 3, 4, 5, 5, 6]);

console.log("\n=== Contenido del Set (sin duplicados) ===");
console.log(numeros);

// Agregar un nuevo número
numeros.add(7);

// Verificar si un número existe
console.log("¿Existe el número 3?", numeros.has(3));

// Eliminar un número
numeros.delete(2);

// Recorrer el Set con for...of
console.log("\n=== Recorrido del Set ===");
for (const numero of numeros) {
  console.log(numero);
}

/* ===================================================
   TASK 3 - Creación de un Map
   =================================================== */

// Map que relaciona categoría con nombre del producto
const categoriasProductos = new Map();

// Agregando datos al Map
categoriasProductos.set("Tecnología", "Laptop");
categoriasProductos.set("Accesorios", "Mouse");
categoriasProductos.set("Periféricos", "Teclado");

/* ===================================================
   TASK 4 - Iteración sobre estructuras de datos
   =================================================== */

// Recorrido del objeto con for...in
console.log("\n=== Lista de productos (for...in) ===");
for (const key in productos) {
  console.log(`Clave: ${key}`, productos[key]);
}

// Uso de métodos de objeto
console.log("\n=== Object.keys() ===");
console.log(Object.keys(productos));

console.log("\n=== Object.values() ===");
console.log(Object.values(productos));

console.log("\n=== Object.entries() ===");
console.log(Object.entries(productos));

// Recorrido del Map con forEach
console.log("\n=== Categorías y productos (Map) ===");
categoriasProductos.forEach((valor, clave) => {
  console.log(`Categoría: ${clave} → Producto: ${valor}`);
});

/* ===================================================
   TASK 5 - Pruebas finales
   =================================================== */

console.log("\n=== Pruebas finales ===");

// Lista completa de productos
console.log("Productos (Objeto):", productos);

// Lista de productos únicos (Set)
console.log("Números únicos (Set):", numeros);

// Categorías y nombres de productos (Map)
console.log("Categorías (Map):", categoriasProductos);
