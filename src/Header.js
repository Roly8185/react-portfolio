import './Header.css';
import miFoto from './assets/miFoto.jpg';
import Nav from './Nav';

function Header(props){
    return(
        <header className="App-header">
            <div className='header-perfil'>
                <img src={miFoto} alt='Foto de perfil' className='foto-perfil'/>
                <div className='header-texto'>
                    <h1>{props.nombre}</h1>
                    <h2>{props.descripcion}</h2>
                </div>
            </div>
            <Nav />
        </header>
    );
}
export default Header;