import { Login, criarUsuario } from '../services/auth.js'

export async function loginController(req, res) {
    const {email, senha } = req.body ?? {}

    if (
        typeof email !== 'string' || !email.trim() ||
        typeof senha !== 'string' || !senha || Buffer.byteLength(senha) > 72
    ) {
        return res.status(400).json({ mensagem: 'Informe um e-mail e uma senha válidos.' })
    }

    const usuario = await Login(email, senha)

    if (!usuario) {
        return res.status(401).json({ mensagem: 'E-mail ou senha inválidos.' })
    }

    return res.status(200).json({ usuario })
}

export async function criarUsuarioController(req, res) {
    const { usuario, nome, email, senha } = req.body ?? {}

    if (
        typeof usuario !== 'string' || !usuario.trim() ||
        typeof nome !== 'string' || !nome.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof senha !== 'string' || !senha || Buffer.byteLength(senha) > 72
    ) {
        return res.status(400).json({ mensagem: 'Informe um e-mail e uma senha válidos.' })
    }

    const novoUsuario = await criarUsuario(usuario, nome, email, senha)
    return res.status(201).json({ usuario: novoUsuario })
}
