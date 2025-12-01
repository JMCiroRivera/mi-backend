const express = require('express');
const app = express();
app.use(express.json());


app.get('/', (req, res) => {
    res.send("Servidor funcionando");
});

app.get('/usuarios', (req, res) => {
    res.json([
        { id: 1, nombre: "Juan" },
        { id: 2, nombre: "María" },
        { id: 3, nombre: "Carlos" }
    ]);
});

app.post('/usuarios', (req, res) => {
    const datosRecibidos = req.body;

    res.json({
        mensaje: "Usuario creado correctamente",
        datos: datosRecibidos
    });
});

app.put('/usuarios/:id', (req, res) => {
    const id = req.params.id;     // ID enviado en la URL
    const nuevosDatos = req.body; // Datos enviados en el body

    res.json({
        mensaje: "Usuario actualizado correctamente",
        idActualizado: id,
        nuevosDatos: nuevosDatos
    });
});

app.delete('/usuarios/:id', (req, res) => {
    const id = req.params.id; // ID que viene en la URL

    res.json({
        mensaje: "Usuario eliminado correctamente",
        idEliminado: id
    });
});



app.listen(3000, () => {
    console.log("Servidor escuchando en puerto 3000");
});
