const express = require('express');
const app = express();
const port = 5131
const rutas = require ('./tareasRoutes');

app.use(express.json());
app.use('/',rutas);

app.listen(port,() => {
    console.log('listening on port 5131');
});

