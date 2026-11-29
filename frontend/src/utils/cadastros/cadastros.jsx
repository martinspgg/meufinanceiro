import { useState } from 'react'
import './cadastros.css'

export default function Cadastros() {
    const [modo, setModo] = useState('gasto')
    const [mensagem, setMensagem] = useState('')
    const isGasto = modo === 'gasto'
    const hoje = new Intl.DateTimeFormat('sv-SE').format(new Date())

    function selecionarModo(novoModo) {
        setModo(novoModo)
        setMensagem('')
    }

    function salvar(event) {
        event.preventDefault()
        setMensagem('O salvamento ainda está indisponível.')
    }

    return (
        <div className="cadastros">
            <div className="cadastrosCard">
                <div className="cadastrosOpcoes" role="group" aria-label="Tipo de cadastro">
                    <button type="button" aria-pressed={isGasto} onClick={() => selecionarModo('gasto')}>
                        Novo gasto
                    </button>
                    <button type="button" aria-pressed={!isGasto} onClick={() => selecionarModo('orcamento')}>
                        Orçamento
                    </button>
                </div>

                <form key={modo} onSubmit={salvar} className="cadastrosForm">
                    <div className="cadastrosCampos">
                        {isGasto && (
                            <label>
                                Descrição
                                <input name="descricao" placeholder="Ex.: Mercado" required />
                            </label>
                        )}

                        <label>
                            {isGasto ? 'Valor em reais' : 'Orçamento mensal em reais'}
                            <input name="valor" inputMode="decimal" placeholder="0,00" required />
                        </label>

                        {isGasto && (
                            <>
                                <label>
                                    Categoria
                                    <select name="categoria" defaultValue="alimentacao">
                                        <option value="alimentacao">Alimentação</option>
                                        <option value="moradia">Moradia</option>
                                        <option value="transporte">Transporte</option>
                                        <option value="saude">Saúde</option>
                                        <option value="lazer">Lazer</option>
                                        <option value="outros">Outros</option>
                                    </select>
                                </label>

                                <label>
                                    Data
                                    <input name="data" type="date" defaultValue={hoje} required />
                                </label>
                            </>
                        )}
                    </div>

                    <button type="submit" className="cadastrosSalvar">
                        {isGasto ? 'Salvar gasto' : 'Salvar orçamento'}
                    </button>
                    {mensagem && <p role="status">{mensagem}</p>}
                </form>
            </div>
        </div>
    )
}
