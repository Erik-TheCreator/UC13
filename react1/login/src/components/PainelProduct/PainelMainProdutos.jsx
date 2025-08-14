import React from 'react'
import "./PainelMainProdutos.css"
import { useState } from 'react'

export const PainelMainProdutos = () => {
    const [descricaoField, setDescricaoField] = useState("")
    const [codigoInternoField, setCodigoInternoField] = useState("")
    const [codigoBarrasField, setCodigoBarrasField] = useState("")
    const [unidadeComercialField, setUnidadeComercialField] = useState("")
    const [classificacaoField, setClassificacaoField] = useState("")
    const [precoField, setPrecoField] = useState("")




    
  return (
    <div className='conteinerProdutos'>
        <form>
            <fieldset>
                <legend>Produtos</legend>
                <div className='form-container'>
                    <div className='form-group'>
                        <label>Descrição</label>
                        <input type="text" 
                        placeholder='Descrição'
                        onChange={(e) => setDescricaoField(e.target.value)}/>
                    </div>
                    <div className='form-group'>
                        <label>Codigo interno</label>
                        <input type="text" 
                        placeholder='Codigo Interno'
                        onChange={(e) => setCodigoInternoField(e.target.value)}/>
                    </div>
                    <div className='form-group'>
                        <label>Codigo Barras</label>
                        <input type="text" 
                        placeholder='Codigo Barras'
                        onChange={(e) => setCodigoBarrasField(e.target.value)}/>
                    </div>
                    <div className='form-group'>
                        <label>Unidade Comercial</label>
                        <select name="unidadecomercial" id="unidadecomercical" onChange={(e) => setUnidadeComercialField(e.target.value)}>
                            <option value="seila">Seila</option>
                        </select>
                    
                    </div>
                    <div className='form-group'>
                        <label>Classificação Fiscal</label>
                        <input type="text" 
                        placeholder='Classificação Fiscal'
                        onChange={(e) => setClassificacaoField(e.target.value)}/>
                    </div>
                    <div className='form-group'>
                        <label>Preço de Venda</label>
                        <input type="text" 
                        placeholder='Preço de Venda'
                        onChange={(e) => setPrecoField(e.target.value)}/>
                    </div>
                    <div className='form-actions'>
                        <button>Cadastrar</button>
                    </div>
                    
                </div>
            </fieldset>
        </form>
        <div className='tableListProdutos'>
        <table>
          <thead>
            <tr>
              <th>DESCRIÇÃO</th>
              <th>CODIGO INTERNO</th>
              <th>CODIGO BARRAS</th>
              <th>UNIDADE COMERCIAL</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>É SABE COMO É NE</th>
              <th>5102</th>
              <th>6565</th>
              <th>423</th>
            </tr>
          </tbody>
        </table>
      </div>
        
    </div>
  )
}
