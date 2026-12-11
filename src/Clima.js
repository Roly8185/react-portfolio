import { useState } from "react";
import { useEffect } from "react";
import './Clima.css';

function Clima (){
    const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
    const ciudad = "Santa Cruz de la Sierra";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=Santa+Cruz+de+la+Sierra,BO&appid=${apiKey}&units=metric&lang=es`;
    const[clima, setClima] = useState(null);
   
    useEffect(() => {
        fetch(url)
        .then(respuesta => respuesta.json())
        .then(datos => setClima(datos));
    }, []);

    return (
        <section className="Clima">
            <h2>Clima actual en Santa Cruz</h2>
            {clima === null ? (
            <p>Cargando...</p>
             ) : (
            <div>
                <p>🌡️ Temperatura: {clima.main.temp}ºC</p>
                <p>🌡️ Condición: {clima.weather[0].description}</p>
                <p>💧 Humedad: {clima.main.humidity}%</p>
            </div>
            )}
        </section>
                
    );


}

export default Clima;


//const climaDatos = document.getElementById("clima-datos");

//fetch(url)
//  .then(function(respuesta) {
//    return respuesta.json();
//  })
//  .then(function(datos) {
//    const temperatura = datos.main.temp;
//    const descripcion = datos.weather[0].description;
//    const humedad = datos.main.humidity;

//    climaDatos.innerHTML = `
//      <p>🌡️ Temperatura: ${temperatura}°C</p>
//      <p>🌤️ Condición: ${descripcion}</p>
//      <p>💧 Humedad: ${humedad}%</p>
//    `;
//  })
//  .catch(function() {
//    climaDatos.textContent = "No se pudo cargar el clima. Intenta más tarde.";
//  });