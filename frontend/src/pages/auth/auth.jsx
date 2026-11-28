import { useState } from "react"
import { useNavigate } from "react-router"
import "./auth.css"

function Auth() {
    const navigate = useNavigate()
    const [mostrarSenha, setMostrarSenha] = useState(false)

    function entrar(event) {
        event.preventDefault()
        navigate('/dashboard')
    }

    return (
        <main className="authContainer">
            <div className="authContent">
                <div className="authCard">
                    <h1>Faça seu login</h1>

                    <form className="formContainer" onSubmit={entrar}>
                        <div className="authField">
                            <label htmlFor="usr">E-mail</label>
                            <input type="email" id="usr" name="usr" placeholder="seu@email.com" autoComplete="username" required />
                        </div>

                        <div className="authField authPassword">
                            <label htmlFor="pass">Senha</label>
                            <input type={mostrarSenha ? "text" : "password"} id="pass" name="pass" placeholder="Sua senha" autoComplete="current-password" required />
                            <button type="button" className="authPasswordToggle" onClick={() => setMostrarSenha(!mostrarSenha)}>
                                {mostrarSenha ? "Ocultar" : "Mostrar"}
                            </button>
                        </div>

                        <div className="authOptions">
                            <label className="authRemember">
                                <input type="checkbox" name="remember" />
                                Lembrar de mim
                            </label>
                            {/* <button type="button" className="authLink" disabled>Esqueci minha senha</button> */}
                        </div>

                        <button type="submit" className="btn-entrar">Entrar</button>
                    </form>

                    <p className="authSignup">
                        Não tem conta ainda? <button type="button" className="authLink" disabled>Crie agora</button>
                    </p>
                </div>
            </div>

            <aside className="authIllustration">
                <p>Acesse suas finanças em um só lugar.</p>
            </aside>
        </main>
    )
}

export default Auth
