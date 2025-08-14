import React from 'react'
import "./MenuBar.css"
import { TbTax,TbPackages } from "react-icons/tb";
import { FaTruckLoading,FaFileInvoiceDollar } from "react-icons/fa";
import { LuPackagePlus,LuPackageMinus } from "react-icons/lu";
import { GoPackageDependencies } from "react-icons/go";




export const MenuBar = ({setActionPainelProduct}) => {
  return (
    <div className='menuBar'>
                <ul>
                    <li onClick={()=>setActionPainelProduct("classificacaofiscal")}> <TbTax />Fiscal</li>
                    <li onClick={()=>setActionPainelProduct("addproduto")}> <LuPackagePlus />
                    Add Produto</li>
                    <li onClick={()=>setActionPainelProduct("fornecedor")}> <FaTruckLoading />
                    Fornecedor</li>
                    <li onClick={()=>setActionPainelProduct("notafiscal")}> <FaFileInvoiceDollar />
                    Nota Fiscal</li>
                    <li onClick={()=>setActionPainelProduct("entrada")}> <GoPackageDependencies />
                    Entrada</li>
                    <li onClick={()=>setActionPainelProduct("consulta")}> <LuPackageMinus />
                    Consulta </li>
                    <li onClick={()=>setActionPainelProduct("relatorios")}> <TbPackages />
                    Relatórios</li>
                </ul>
            </div>
  )
}
