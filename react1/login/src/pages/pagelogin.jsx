import '../App.css'
import logo from "../assets/loginIMG.png"
import { TextField } from '../components/TextField'
import { Botao } from '../components/Botao'
function PageLogin() {

  return (
    <div className='container'>
    <img src={logo} alt="" className='imgLogo'/>
    <TextField tipo={"text"} placeholder={"Login"}></TextField>
    <TextField tipo={"password"} placeholder={"Password"}></TextField>
    <Botao titulo={"Entrar"}></Botao>
    </div>
      
  )
}

export default PageLogin
