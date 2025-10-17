import jwt from "jsonwebtoken"
import { SECRET } from "../../config.js"

// Genera un token nuevo con los datos del usuario
export function generateToken(user) {
  const payload = {
    id: user._id,
    email: user.email,
    name: user.name,
  }

  // 7 días de validez
  return jwt.sign(payload, SECRET, { expiresIn: "7d" })
}
