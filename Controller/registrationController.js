const express = require('express');
const registration = require('../Models/registrationModel');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');


const registrationController = async (req, res) => {
    const {username,email,password } = req.body;
    

    // middleware validation
    let exixstingEmail = await registration.findOne({email: email});
    
    if (exixstingEmail) {
        return res.send('Email already exists');
    }

    let newRegistration = new registration({
        username: username,
        email: email,
        password: password  
    });
    
    newRegistration.save();
    res.send('Registration successful');
};
module.exports = registrationController;