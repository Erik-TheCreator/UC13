import React from 'react'
import { MenuBar } from '../components/PainelProduct/MenuBar'
import { useState } from 'react'
import { PainelMainClassificaoFiscal } from '../components/PainelProduct/PainelMainClassificaoFiscal'
import { PainelMainProdutos } from '../components/PainelProduct/PainelMainProdutos'
import { PainelMainFornecedor } from '../components/PainelProduct/PainelMainFornecedor'
import { PainelMainConsulta } from '../components/PainelProduct/PainelMainConsulta'
import PainelMainRelatorio from '../components/PainelProduct/PainelMainRelatorio'
export const PainelProduct = () => {
  const [actionPainelProduct,setActionPainelProduct]=useState("classificacaofiscal")

  const painelsProduct={
    classificacaofiscal:(<div>
      <PainelMainClassificaoFiscal/>
    </div>),
    addproduto:(<div>
      <PainelMainProdutos/>
    </div>),
    fornecedor:(<div>
      <PainelMainFornecedor/>
    </div>),
    notafiscal:(<div>
      <h1>Tela Nota Fiscal</h1>
    </div>),
    entrada:(<div>
      <h1>Tela Entrada</h1>
    </div>),
    consulta:(<div>
      <PainelMainConsulta/>
    </div>),
    relatorios:(<div>
      <PainelMainRelatorio/>
    </div>)
  }
  return (
    <div>
        <nav className='headerMenu'>
          <MenuBar setActionPainelProduct={setActionPainelProduct}/>  
        </nav>
        {painelsProduct[actionPainelProduct]||painelsProduct.classificacaofiscal}
    </div>
  )
}
