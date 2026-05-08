import "../styles/Login.css";
import { Link } from "react-router-dom";
const Login = () => {
    return (

        <div className="contenedor">
            <div className="loginbox">
                <h1>Login</h1>
                <form>
                      <input type="email" placeholder="Correo electronico" />
                      <input type="password" placeholder="Contraseña" />
                      <button type="submit">Ingresar</button>
                </form> 
                <Link to="/registro" className="registro">
                    Registrarse
                </Link>
            </div>
        </div>
    );
};

export default Login;