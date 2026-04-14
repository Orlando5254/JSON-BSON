use ('escuela')

db.createCollection('estudiantes');
db.estudiantes.insertMany([
    //Orlando Jesus 5 documentos de alumnos

    {
        nombre:"Maria sofia",
        edad: 16,
        activo:true,
        cursos: ["Matematicas" , "Historia"  , "Ingles"],
        contacto: {
            email:"mariasofia1242@gmail.com",
            telefono:"73846126485"
        },
        promedio: 8.2

    },
    {
        nombre: "Rolando cristiano",
        edad:19,
        activo:false,
        cursos: ["Matematicas" , "Ingles" , "Quimica"],
        contacto: {
            email:"Rolando9235y7@example.com",
            telefono:"7823758679575"
        },
        promedio: 7.1
    },
    {
        nombre: "Orlando jesus",
        edad:17,
        activo: true,
        cursos: ["Matematicas" , "Español" , "Ingles"],
        contacto: {
            email:"orlandoexample1231@example.com",
            telefono:21415612
        },
        promedio: 8.1
    },
    {
        nombre: "Josue cristian",
        edad:19,
        activo: true,
        cursos: ["Matematicas" , "Quimica" , "Historia"],
        contacto: {
            email:"josueexample1231@example.com",
            telefono:9437437478
        },
        promedio: 9.1
    },
    {
        nombre: "Paulo antonio",
        edad:19,
        activo: true,
        cursos: ["Ingles" , "Quimica" , "Matematicas"],
        contacto: {
            email:"Pauloant12324@example.com",
            telefono:94785894
        },
        promedio: 10
    },
]);

//use('escuela');
//db.estudiantes.find();