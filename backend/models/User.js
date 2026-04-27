//Se importa mongoose
const mongoose = require("mongoose");

//Esquema de usuarios 
const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true,
        unique: true // no permite usuarios repetidos
    },

    password: {
        type: String,
        require: true

    }
});

//Exportar el modelo
module.exports = mongoose.model("User", UserSchema);