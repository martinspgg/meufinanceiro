import bcrypt from 'bcrypt'
import { pool } from '../database/db.js'

export async function criarUsuario(usuario, nome, email, senha) {
    if (
        typeof usuario !== 'string' || !usuario || 
        typeof nome !== 'string' || !nome ||
        typeof senha !== 'string' || !senha || Buffer.byteLength(senha) > 72) {
        throw new Error('A senha deve ter entre 1 e 72 bytes')
    }

    const hash = await bcrypt.hash(senha, 12)

    const { rows } = await pool.query(
        'INSERT INTO usuarios (usuario, nome, email, hash) VALUES ($1, $2, $3, $4) RETURNING id, usuario, nome, email',
        [usuario.trim().toLocaleLowerCase(), nome.trim(), email.trim().toLowerCase(), hash],
    )
    return rows[0]
}

export async function Login(email, senha) {
    const { rows } = await pool.query(
        'SELECT id, hash FROM usuarios WHERE email = $1',
        [email.trim().toLowerCase()],
    )

    const usuario = rows[0]
    if (!usuario) return null

    const senhaCorreta = await bcrypt.compare(senha, usuario.hash)
    return senhaCorreta ? { id: usuario.id } : null
}
