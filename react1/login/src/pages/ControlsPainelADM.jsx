import OptionsSide from "../components/PainelADM/OptionsSide"
import { useState } from "react"
import "./ControlsPainelADM.css"
import { PainelProduct } from "./PainelProduct"
export const ControlsPainelADM = () => {
  const [actionPainel,setActionPainel]=useState("relatorio")

  const painel={
    relatorio:(<>
      <div className="configPainel">
        <h1>Tela Relatorio</h1>
        </div>

      </>),

    estoque:(<>
      <div className="configPainel">
        <h1 className="titlePage">Estoque</h1>
        <PainelProduct/>
        </div>
        
      </>),

    usuario:(<>
      <div className="configPainel">
        <h1>Tela Usuario</h1>
        </div>
        
      </>)
  }



  return (

    <div className="painel_adm">
      <OptionsSide onSelectionPainel={setActionPainel}/>
      <div className="painel_container">
        {painel[actionPainel]||paineis.relatorio}
      </div>
      </div>
    
  )
}

export default ControlsPainelADM