const express= require( 'express');
const  cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/photo',express.static('photo'));

const userRoutes =require ('./routes/clients');

app.use('/clients',userRoutes);

app.listen(5000, ()=>console.log('serveur demarré sur http://localhost:5000'));
