import { useRef, useState } from 'react'
import Cadastros from '../../utils/cadastros/cadastros.jsx'
import './extrato.css'

export default function Extrato() {
    const popup = useRef(null)
    const [formularioAberto, setFormularioAberto] = useState(false)
    const mesAtual = new Intl.DateTimeFormat('sv-SE', {
        year: 'numeric',
        month: '2-digit',
    }).format(new Date())

    function abrirCadastro() {
        setFormularioAberto(true)
        popup.current.showModal()
    }

    return (
        <section className="extrato" aria-labelledby="extrato-titulo">
            <header className="extratoCabecalho">
                <h1 id="extrato-titulo">Extrato</h1>
                <div className="extratoAcoes">
                    <input type="month" aria-label="Mês do extrato" defaultValue={mesAtual} />
                    <button type="button" className="extratoNovo" onClick={abrirCadastro}>
                        + Novo gasto
                    </button>
                </div>
            </header>

            <div className="extratoCard">
                <div className="extratoFiltros">
                    <label>
                        Categoria
                        <select name="categoria"><option>Todas</option></select>
                    </label>
                    <label>
                        Origem
                        <select name="origem"><option>Todas</option></select>
                    </label>
                </div>

                <p className="extratoContagem">0 lançamentos</p>
                <div className="extratoTabela">
                    <table aria-label="Lançamentos do extrato">
                        <thead>
                            <tr>
                                <th scope="col">Descrição</th>
                                <th scope="col">Categoria</th>
                                <th scope="col">Data</th>
                                <th scope="col">Origem</th>
                                <th scope="col">Valor</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td colSpan={5}>Nenhum lançamento.</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <dialog ref={popup} className="extratoPopup" aria-labelledby="extrato-popup-titulo" onClose={() => setFormularioAberto(false)}>
                <header className="extratoCabecalho">
                    <h2 id="extrato-popup-titulo">Cadastros</h2>
                    <button type="button" className="extratoFechar" onClick={() => popup.current.close()}>
                        Fechar
                    </button>
                </header>
                {formularioAberto && <Cadastros />}
            </dialog>
        </section>
    )
}
