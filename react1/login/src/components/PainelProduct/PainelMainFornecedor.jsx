import React, { useState } from 'react';
import "./PainelMainFornecedor.css"
export const PainelMainFornecedor = () => {
    const [razaoSocialField, setRazaoSocialField] = useState("");
    const [cnpjField, setCnpjField] = useState("");
    const [telefoneField, setTelefoneField] = useState("");
    const [emailField, setEmailField] = useState("");

    return (
        <div className='containerFornecedor'>
            <form>
                <fieldset>
                    <legend>Fornecedor</legend>
                    <div className='form-container'>
                        <div className='form-group'>
                            <label>Razão Social</label>
                            <input 
                                type="text" 
                                placeholder='Razão Social'
                                onChange={(e) => setRazaoSocialField(e.target.value)}
                            />
                        </div>
                        <div className='form-group'>
                            <label>CNPJ</label>
                            <input 
                                type="text" 
                                placeholder='CNPJ'
                                onChange={(e) => setCnpjField(e.target.value)}
                            />
                        </div>
                        <div className='form-group'>
                            <label>Telefone</label>
                            <input 
                                type="text" 
                                placeholder='Telefone'
                                onChange={(e) => setTelefoneField(e.target.value)}
                            />
                        </div>
                        <div className='form-group'>
                            <label>Email</label>
                            <input 
                                type="email" 
                                placeholder='Email'
                                onChange={(e) => setEmailField(e.target.value)}
                            />
                        </div>
                        <div className='form-actions'>
                            <button type="submit">Cadastrar</button>
                        </div>
                    </div>
                </fieldset>
            </form>

            <div className='tableListFornecedor'>
                <table>
                    <thead>
                        <tr>
                            <th>RAZÃO SOCIAL</th>
                            <th>CNPJ</th>
                            <th>TELEFONE</th>
                            <th>EMAIL</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Empresa Exemplo Ltda</td>
                            <td>12.345.678/0001-90</td>
                            <td>(11) 99999-9999</td>
                            <td>exemplo@empresa.com</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
