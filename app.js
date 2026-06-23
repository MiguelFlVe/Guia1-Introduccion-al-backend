const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.json({ message: '¡Hola, bienvenidos a la clase de ADSO 3315656!' });
});

app.get('/aprendices', (req, res) => {
    res.json({ message: '¡Hola, bienvenidos a la clase de ADSO 3315656!',
        aprendices: [
            { nombre: 'Juan', edad: 20 },
            { nombre: 'María', edad: 22 },
            { nombre: 'Pedro', edad: 21 },
            { nombre: 'Ana', edad: 23 },
            { nombre: 'Luis', edad: 24 }
        ]
    });
});

app.get('/programas', (req, res) => {
    res.json({ message: '¡Hola, bienvenidos a la clase de ADSO 3315656!',
        programas: [
            { nombre: 'Programación Web', duracion: '6 meses' },
            { nombre: 'Desarrollo de Aplicaciones Móviles', duracion: '8 meses' },
            { nombre: 'Inteligencia Artificial', duracion: '12 meses' },
            { nombre: 'Ciberseguridad', duracion: '10 meses' },
            { nombre: 'Big Data', duracion: '9 meses' }
        ]
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});