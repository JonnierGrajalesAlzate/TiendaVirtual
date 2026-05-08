import "../styles/Login.css";
import { Link } from "react-router-dom";
import Button from "../components/IU/Button";
const Login = () => {
    return (

        <div className="contenedor">
            <div className="loginbox">
                <h1>Login</h1>
                <form>
                      <input type="email" placeholder="Correo electronico" />
                      <input type="password" placeholder="Contraseña" />
                      <Button texto = "ingresar" ruta='/inicio'></Button>
                </form> 
                
                <Link to = "/registro" className="registro">Registar</Link>
            </div>
        </div>
    );
};

export default Login;