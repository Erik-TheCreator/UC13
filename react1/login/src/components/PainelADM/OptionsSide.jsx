import "./OptionSide.css"
import { useState } from "react"
export const OptionsSide = ({onSelectionPainel}) => {
  const [isOpen,setisOpen]=useState(false)

  const toggleBar=()=>{
    setisOpen(!isOpen)
  }

  function handleClick(painel){
    onSelectionPainel(painel)
  }

  return (
    
    <div id="barra" style={{width:isOpen?"150px":"40px"}}onClick={toggleBar}>
     <ul>
           <li onClick={()=>handleClick("relatorio")}> 
            <span class="material-icons bar-chart-icon">bar_chart</span> <span class="texto">Relatorio</span></li>
            <li onClick={()=>handleClick("estoque")}><span class="material-icons inventory-2-icon">inventory_2</span> <span class="texto">Estoque</span></li>
            <li onClick={()=>handleClick("usuario")}><span class="material-icons ">account_circle</span><span class="texto">Usuarios</span></li>
            <li><span class="material-icons ">logout</span> <span class="texto">Logout</span></li>
         </ul>
    </div>
  )
        

    
  
}

export default OptionsSide