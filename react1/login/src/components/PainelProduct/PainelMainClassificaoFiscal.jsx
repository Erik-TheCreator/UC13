import React, { useState } from 'react'
import "./PainelMainClassificaoFiscal.css"
import { GrEdit } from "react-icons/gr";
import { MdDeleteForever } from "react-icons/md";

export const PainelMainClassificaoFiscal = () => {
  const [ncmField, setNcmField] = useState("")
  const [cfopField, setCfopField] = useState("")
  const [cestField, setCestField] = useState("")
  const [cstIcmsField, setCstIcmsField] = useState("");
  const [aliquotaIcmsField, setAliquotaIcmsField] = useState("");
  const [cstPisField, setCstPisField] = useState("");
  const [aliquotaPisField, setAliquotaPisField] = useState("");
  const [cstCofinsField, setCstCofinsField] = useState("");
  const [aliquotaCofinsField, setAliquotaCofinsField] = useState("");

  const classificacoes = [
    {ncm: 3213333, cfop: 4132, icms: 19.00, pis: 2.00, cofins: 8.00},
    {ncm: 4002222, cfop: 5102, icms: 18.00, pis: 1.65, cofins: 7.60},
    {ncm: 8528888, cfop: 6108, icms: 12.00, pis: 2.50, cofins: 9.25},
    {ncm: 1001111, cfop: 5101, icms: 7.00, pis: 0.65, cofins: 3.00},
    {ncm: 2710000, cfop: 6102, icms: 25.00, pis: 1.00, cofins: 4.50},
    {ncm: 8471111, cfop: 6101, icms: 17.00, pis: 1.80, cofins: 8.60},
    {ncm: 3003333, cfop: 5102, icms: 0.00, pis: 1.65, cofins: 7.60},
    {ncm: 1701111, cfop: 6108, icms: 12.00, pis: 2.00, cofins: 8.00},
    {ncm: 2203333, cfop: 5102, icms: 25.00, pis: 2.50, cofins: 9.00},
    {ncm: 9018888, cfop: 6101, icms: 18.00, pis: 1.65, cofins: 7.60}
  ];

  return (
    <div className='containerClassificacaoFiscal'>
      <form>
        <fieldset>
          <legend>Classificação Fiscal</legend>
    <div className='form-container'>
          <div className="form-group">
            <label>NCM</label>
            <input
              value={ncmField}
              type="text"
              placeholder="NCM"
              onChange={(e) => setNcmField(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>CFOP</label>
            <input
              value={cfopField}
              type="text"
              placeholder="CFOP"
              onChange={(e) => setCfopField(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>CEST</label>
            <input
              value={cestField}
              type="text"
              placeholder="CEST"
              onChange={(e) => setCestField(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>CST ICMS</label>
            <input
              value={cstIcmsField}
              type="text"
              placeholder="CST ICMS"
              onChange={(e) => setCstIcmsField(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Alíquota ICMS (%)</label>
            <input
              value={aliquotaIcmsField}
              type="number"
              step="0.01"
              placeholder="Alíquota ICMS"
              onChange={(e) => setAliquotaIcmsField(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>CST PIS</label>
            <input
              value={cstPisField}
              type="text"
              placeholder="CST PIS"
              onChange={(e) => setCstPisField(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Alíquota PIS (%)</label>
            <input
              value={aliquotaPisField}
              type="number"
              step="0.01"
              placeholder="Alíquota PIS"
              onChange={(e) => setAliquotaPisField(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>CST COFINS</label>
            <input
              value={cstCofinsField}
              type="text"
              placeholder="CST COFINS"
              onChange={(e) => setCstCofinsField(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Alíquota COFINS (%)</label>
            <input
              value={aliquotaCofinsField}
              type="number"
              step="0.01"
              placeholder="Alíquota COFINS"
              onChange={(e) => setAliquotaCofinsField(e.target.value)}
            />
          </div>
          <div className='form-actions'>
            <button>Cadastrar</button>

          </div>
          </div>
        </fieldset>
      </form>
      <div className='tableListClassificacaoFiscal'>
        <table>
          <thead>
            <tr>
              <th>NCM</th>
              <th>CFOP</th>
              <th>ICMS (%)</th>
              <th>PIS (%)</th>
              <th>COFINS (%)</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
              {classificacoes.map((valor)=>(<tr> <th>{valor.ncm}</th> 
              <th>{valor.cfop}</th>
              <th>{valor.icms}</th>
              <th>{valor.pis}</th>
              <th>{valor.cofins}</th>
              <th><GrEdit></GrEdit><MdDeleteForever></MdDeleteForever></th>

              </tr>
            ))}
 
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default PainelMainClassificaoFiscal;



