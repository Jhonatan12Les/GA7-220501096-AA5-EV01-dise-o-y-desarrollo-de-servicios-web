const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

//registro de usuarios

router.post("/register", async (req, res) => {
    try {
        const { username, password} = req.body;

        //Encriptar contraseña
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //Crear usuario
        const newUser = new User({
            username,
            password: hashedPassword
        });

        await newUser.save();
        res.json("Usuario registrado correctamente")

    } catch(error) {
        res.status(400).json("Error al registrar usuario")
    }
});

//login 
router.post("/login", async (req, res) => {
    try{
        const {username, password} = req.body;

        //Buscar usuario
        const user = await User.findOne({ username });
        if(!user) return res.status(400).json("Usuario no encontrado");

        //Comparar contraseña
        const validPassword = await bcrypt.compare(password, user.password);
        if(!validPassword)
            return res.status(400).json("Error de autentiacion");
        
        res.json("Autenticaion satisfactoria");
        } catch (error) {
            res.status(500).json("Error del servidor");
        }  
});

module.exports = router;