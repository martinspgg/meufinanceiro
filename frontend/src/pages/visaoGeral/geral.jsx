import "./geral.css"

export default function Geral() {
    return (
        <div className="geralContainer">
            <h1>Visão Geral</h1>
            <div className="geralContent">
                <div className="geralResumo">
                    <div className="cardsContent"></div>
                    <div className="cardsContent"></div>
                    <div className="cardsContent"></div>
                </div>
                <div className="geralDetalhes">
                    <div className="geralColuna">
                        <div className="cardsContent cardsContent4"></div>
                        <div className="cardsContent cardsContent5"></div>
                    </div>
                    <div className="geralColuna">
                        <div className="cardsContent"></div>
                        <div className="cardsContent cardsContent7"></div>
                        <div className="cardsContent cardsContent8"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
