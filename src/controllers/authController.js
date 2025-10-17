import userModel from "../models/userModel.js"
import bcrypt from "bcrypt"
import { generateToken } from "../utils/generateToken.js"

export async function register(req, res) {
    try {
        const { name, lastName, email, age, password } = req.body

        // Validamos campos básicos
        if (!name || !lastName || !email || !age || !password) {
            return res.status(400).json({ message: "Faltan campos obligatorios" })
        }

        // Verificamos si ya existe el email
        const userExists = await userModel.findOne({ email })
        if (userExists) {
            return res.status(400).json({ message: "El usuario ya existe" })
        }

        // Creamos y guardamos
        const newUser = new userModel({ name, lastName, email, age, password })
        await newUser.save()

        const token = generateToken(newUser)

        res.status(201).json({
            message: "Usuario registrado correctamente",
            user: {
                id: newUser._id,
                name: newUser.name,
                lastName: newUser.lastName,
                email: newUser.email,
            },
            token,
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al registrar usuario" })
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ message: "Faltan datos" })
        }

        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({ message: "Contraseña incorrecta" })
        }

        const token = generateToken(user)

        res.status(200).json({
            message: "Login exitoso",
            user: {
                id: user._id,
                name: user.name,
                lastName: user.lastName,
                email: user.email,
            },
            token,
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al iniciar sesión" })
    }
}
