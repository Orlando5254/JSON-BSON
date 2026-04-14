// OPERADORES DE COMPARACIÓN EN MONGODB
// Base de datos : tienda_online
// Colección     : productos
// ============================================================
// Operadores cubiertos:
//   $eq   → igual a
//   $ne   → no igual a
//   $gt   → mayor que
//   $gte  → mayor o igual que
//   $lt   → menor que
//   $lte  → menor o igual que
//   $in   → valor pertenece a un array de valores
// ============================================================

// 1) Seleccionar / crear la base de datos
use('tienda_online');

// 2) Crear la colección
db.createCollection('productos');

// 3) Limpiar datos previos (hace el ejemplo reproducible)
db.productos.deleteMany({});

// 4) Insertar 12 productos con campos variados
db.productos.insertMany([
    {
        nombre: "Laptop Gaming Pro",
        categoria: "Computadoras",
        marca: "TechBrand",
        precio: 1499.99,
        stock: 25,
        calificacion: 4.8,
        enOferta: false,
        garantiaMeses: 24
    },
    {
        nombre: "Smartphone Ultra X",
        categoria: "Telefonos",
        marca: "SmartCo",
        precio: 899.99,
        stock: 120,
        calificacion: 4.5,
        enOferta: true,
        garantiaMeses: 12
    },
    {
        nombre: "Auriculares Bluetooth",
        categoria: "Audio",
        marca: "SoundMax",
        precio: 79.99,
        stock: 300,
        calificacion: 4.0,
        enOferta: true,
        garantiaMeses: 12
    },
    {
        nombre: "Monitor 4K 27\"",
        categoria: "Computadoras",
        marca: "VisionPlus",
        precio: 549.99,
        stock: 40,
        calificacion: 4.7,
        enOferta: false,
        garantiaMeses: 36
    },
    {
        nombre: "Teclado Mecánico RGB",
        categoria: "Periféricos",
        marca: "TechBrand",
        precio: 129.99,
        stock: 85,
        calificacion: 4.3,
        enOferta: false,
        garantiaMeses: 12
    },
    {
        nombre: "Mouse Inalámbrico",
        categoria: "Periféricos",
        marca: "SmartCo",
        precio: 39.99,
        stock: 200,
        calificacion: 3.9,
        enOferta: true,
        garantiaMeses: 12
    },
    {
        nombre: "Tablet Pro 11\"",
        categoria: "Telefonos",
        marca: "TechBrand",
        precio: 699.99,
        stock: 60,
        calificacion: 4.6,
        enOferta: false,
        garantiaMeses: 12
    },
    {
        nombre: "Webcam Full HD",
        categoria: "Periféricos",
        marca: "VisionPlus",
        precio: 89.99,
        stock: 150,
        calificacion: 4.1,
        enOferta: true,
        garantiaMeses: 12
    },
    {
        nombre: "SSD NVMe 1TB",
        categoria: "Almacenamiento",
        marca: "DataSpeed",
        precio: 99.99,
        stock: 500,
        calificacion: 4.9,
        enOferta: false,
        garantiaMeses: 60
    },
    {
        nombre: "Disco Duro Externo 2TB",
        categoria: "Almacenamiento",
        marca: "DataSpeed",
        precio: 74.99,
        stock: 180,
        calificacion: 4.2,
        enOferta: true,
        garantiaMeses: 24
    },
    {
        nombre: "Impresora Láser",
        categoria: "Oficina",
        marca: "PrintMaster",
        precio: 349.99,
        stock: 15,
        calificacion: 3.7,
        enOferta: false,
        garantiaMeses: 12
    },
    {
        nombre: "Router WiFi 6",
        categoria: "Redes",
        marca: "NetPro",
        precio: 189.99,
        stock: 75,
        calificacion: 4.4,
        enOferta: false,
        garantiaMeses: 24
    }
]);


//operador $eq - igual (equal)
//Sintaxis {campo: {$eq:valor}}
//Orlando Jesus Torres Medrano
//Caso de uso: Buscar todos los productos que sean de una marca especifica.
use('tienda_online');
db.productos.find(
{marca:{$eq: "TechBrand"}}
);
use('tienda_online');
db.productos.find(
{garantiaMeses:{$eq:12}}
);

//Orlando Jesus Torres Medrano
//$ne - no igual (not equal)
//Caso de uso: lista todos los productos que no esten en oferta
use('tienda_online');
db.productos.find(
{enoferta:{$ne:true}}
);
use('tienda_online');
db.productos.find(
{categoria:{$ne:"Periféricos"}}
);

//Orlando Jesus Torres Medrano
//$gt - Mayor que (Greater Than)
//Caso de uso: Productos con mayor precio a $600
use('tienda_online');
db.productos.find(
    {precio:{$gt:600}}
);

//Orlando Jesus Torres Medrano
//$gte - Mayor o Igual que (Greather than or equal)
//Caso de uso: Productos con stock minimo de $100 (Buena disponibilidad)
use('tienda_online');
db.productos.find(
    {stock:{$gte:100}}
);

//Orlando Jesus Torres Medrano
//$lt - Menor que (Less Than)
//Caso de uso: Productos económicos con precio menor a $100 pesos
use('tienda_online');
db.productos.find(
    {precio:{$lt:100}}
);

//Orlando Jesus Torres Medrano
//$lte - Menor o igual (less than o equal)
//Caso de uso: Productos con precio de hasta $150 pesos
use('tienda_onlinde');
db.productos.find(
    {precio:{$lte:150}}
);

//Orlando Jesus Torres Medrano  
//$in - Valores dentro de un Array (in)
//Caso de uso: Buscar productos de categorias especificasen una sola consulta
use('tienda_online');
db.productos.find(
    {categoria: {$in: ["Audio", "Telefonos", "Computadoras"]}}
);