import './Habilidades.css';

function Habilidades() {
    const lista = ['HTML', 'CSS', 'JavaScript', 'React', 'Python'] 

    return(
        <section className = "Habilidades" id='habilidades'>
            <h2>Habilidades</h2>
            <ul>
                {lista.map(function(item){
                    return <li>{item}</li>;
                })}
            </ul>
         </section>   
    );
}

export default Habilidades;