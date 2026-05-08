import "../styles/Inicio.css";
import Navbar from "../components/IU/Navbar";
import Footer from "../components/IU/Footer";
import CardProducto from "../components/IU/CardProducto";


const Inicio = () => {
    return (
        <>
            <Navbar />

            <div className="cards-container">

            <CardProducto
                imagen="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
                nombre="Mancuernas Pro"
                precio="120.000"
                descripcion="Mancuernas profesionales para entrenamiento de fuerza."
            />

            <CardProducto
                imagen="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"
                nombre="Barra Olímpica"
                precio="350.000"
                descripcion="Barra resistente ideal para gimnasio y powerlifting."
            />

        </div>

        <Footer/>

        </>
    );
};

export default Inicio;