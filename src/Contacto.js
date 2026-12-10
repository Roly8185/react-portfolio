import { useState } from "react";
import './Contacto.css';

function Contacto (){

    const[nombre, setNombre] = useState("");
    const[email, setEmail] = useState("");
    const[mensaje, setMensaje] = useState("");
    const[confirmacion, setConfirmacion] = useState("");
    const[colorMensaje, setColorMensaje] = useState("");
    const[maxCaracteres, setmaxCaracteres] = useState("300")

function enviarMensaje (){
    if (nombre === "" || email === "" || mensaje === "" || mensaje.length > maxCaracteres){
        setConfirmacion("Por favor completa todos los campos y no superes los 300 caracteres.");
        setColorMensaje("#cc0000");
    } else {
        setConfirmacion("¡Mensaje enviado! Gracias, " + nombre + ". Te responderé pronto.");
        setColorMensaje("#27ae60");
        setNombre("");
        setEmail("");
        setMensaje("");
        setTimeout(() =>{
            setConfirmacion("");
            setColorMensaje("");
        }, 4000);
    }
    
}

    return (
        <section className="Contacto" id="contacto">
            <h2>Contáctame</h2>
            <label>Nombre</label>
            <input 
                type="text" 
                placeholder = "Tu nombre completo"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            <label>Email</label>
            <input
                type="email" 
                placeholder = "Tu @email.com"
                value = {email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <label>Mensaje</label>
            <textarea 
                placeholder="Esribe tu mensaje aquí"
                value ={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
            />
            

            <button onClick={enviarMensaje} disabled={mensaje.length > 300}>
                Enviar Mensaje
            </button>
                <p style={{color: colorMensaje}}>{confirmacion}</p>

                <small style={{ color: mensaje.length > 300 ? "#cc0000" : "#333333"}}>
                {mensaje.length} / 300 caracteres
            </small>

        </section>
    );



}

export default Contacto;