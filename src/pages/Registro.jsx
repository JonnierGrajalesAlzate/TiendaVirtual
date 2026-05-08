import "../styles/Login.css"
import { Link } from "react-router-dom";

const Registro = () =>{
  return(
     <div className="contenedor">
        <div className="loginbox">
            <h1>Registro</h1>
            <form>
                <input type="text" placeholder="nombre" />
                <input type="text" placeholder="ocupacion" />
                <input type="email" placeholder="correo" />
                <input type="password" placeholder="contrasena" />
                <button type="submit">Registrar</button>
            </form> 
            <Link to="/" className="login">
                    Ingresar
                </Link>
        </div>
     </div>

  );
};

export default Registro