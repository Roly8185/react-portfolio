import './App.css';
import Header from './Header';
import SobreMi from './SobreMi';
import Habilidades from './Habilidades';
import Proyectos from './Proyectos';
import Contacto from './Contacto';
import Clima from './Clima';


function App(){
  return(
    <div className="App">
      <Header nombre="E. Rolando Valencia D." descripcion="Desarrollador web en formación"/>
      <SobreMi />
      <Habilidades />
      <Proyectos />
      <Contacto />
      <Clima/>

    </div>
  )
}

export default App;
