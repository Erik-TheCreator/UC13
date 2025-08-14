import { useState } from "react"
import "./PainelMainConsulta.css"
import { IoIosSearch } from "react-icons/io";
import { SlRefresh } from "react-icons/sl";


export const PainelMainConsulta = () => {
    const [filtrodescricao,setfiltroDescricao]=useState("")
    const [filtrocodigoInterno,setfiltroCodigoInterno]=useState("")
    const [filtroclassificacao,setfiltroClassificacaoFiscal]=useState("")

    const listancm=[{cod:"8471.30.34"},
        {cod:"8471.60.25"},
        {cod:"8471.60.25"},
        {cod:"8528.72.00"},
        {cod:"8443.31.00"}

    ]
    const listaprodutos = [
        {
            produto: "Notebook Dell 15'",
            codigoInterno: "DLL1542",
            unidade: "UN",
            ncm: "8471.30.34",
            quantidade: 3,
            precoVenda: 4299.90,
            valorTotal: 12899.70
        },
        {
            produto: "Mouse Wireless",
            codigoInterno: "MSW2022",
            unidade: "UN",
            ncm: "8471.60.25",
            quantidade: 10,
            precoVenda: 129.90,
            valorTotal: 1299.00
        },
        {
            produto: "Teclado Mecânico",
            codigoInterno: "TKB3020",
            unidade: "UN",
            ncm: "8471.60.25",
            quantidade: 5,
            precoVenda: 349.90,
            valorTotal: 1749.50
        },
        {
            produto: "Monitor 24' LED",
            codigoInterno: "MON24LED",
            unidade: "UN",
            ncm: "8528.72.00",
            quantidade: 2,
            precoVenda: 899.90,
            valorTotal: 1799.80
        },
        {
            produto: "Impressora Multifuncional",
            codigoInterno: "IMP2021",
            unidade: "UN",
            ncm: "8443.31.00",
            quantidade: 1,
            precoVenda: 599.90,
            valorTotal: 599.90
        }
    ];

    const consultaFiltrada= listaprodutos.filter((prod)=>{
        return(  
            prod.codigoInterno.toLowerCase().includes(filtrocodigoInterno.toLowerCase())
         &&
        (filtrodescricao ? prod.produto.toLowerCase().includes( filtrodescricao.toLowerCase()) : true) 
        &&
        (filtroclassificacao ? prod.ncm === filtroclassificacao : true)
            
        )
        
    
     })

    





  return (
    <div className="containerConsulta">
        <div className="filtro">

            <input type="text" placeholder="Descrição do Produto" value={filtrodescricao} onChange={(e)=>setfiltroDescricao(e.target.value)}/>

            <input type="text" placeholder="Codigo Interno" value={filtrocodigoInterno} onChange={(e)=>setfiltroCodigoInterno(e.target.value)}/>

           

            <select value={filtroclassificacao} onChange={(e)=>setfiltroClassificacaoFiscal(e.target.value)}>
                <option value="">Pesquisar</option>
                {listancm.map((ncm,index)=>(
                    <option key={index} value={ncm.cod}>{ncm.cod}</option>

                ))}

            </select>
            
            <button><SlRefresh /> Atualizar
            </button>


        </div>

        <div className="containerTableConsulta">
            <table>
                <thead>
                    <tr>
                        <th>Produto</th>
                        <th>Codigo <br />Interno</th>
                        <th>Unidade</th>
                        <th>NCM</th>
                        <th>Quantidade</th>
                        <th>Preço <br /> Venda(R$)</th>
                        <th>Valor <br /> Total(R$)</th>
                    </tr>
                </thead>
                <tbody>

                {consultaFiltrada.map((row,index)=>(

                    <tr key={index}>

                        <th>{row.produto}</th>
                        <th>{row.codigoInterno}</th>
                        <th>{row.unidade}</th>
                        <th>{row.ncm}</th>
                        <th>{row.quantidade}</th>
                        <th>{row.precoVenda}</th>
                        <th>{row.valorTotal}</th>



                    </tr>
                ))}
                </tbody>
            </table>
            

        </div>


    </div>
  )
}
