require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"])
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const registrationController = require("./Controller/registrationController");
const sRoute = require("./routes/sRoute");
const swaggerJSDoc = require('swagger-jsdoc');
const swagger_ui = require('swagger-ui-express');

app.use(express.json());

mongoose.connect('mongodb+srv://exammogodb:eAY8SnFkwa4lAbGn@cluster0.4ptuqse.mongodb.net/exam?appName=Cluster0').then(() => {
    console.log('Connected to MongoDB');    
}).catch((err) => {
    console.error('Error connecting to MongoDB', err);
});

app.post('/registration',registrationController);

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'User API',
            version: '1.0.0',
            description: 'my first swagger api',
        }
        ,
        servers: [
            {
                url: 'http://localhost:5000',   
    }        
   ]
    },
    apis: ['./routes/*.js'], 
}

const specs = swaggerJSDoc(options);
app.use('/route', sRoute);  
app.use('/api-docs', swagger_ui.serve, swagger_ui.setup(specs));

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});