import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbarr from './componets/Navbarr';
import Maincover from './componets/Maincover';
import Player from './componets/Player';
import players from './players';
import PlayerList from './componets/PlayerList';
import Footer from './componets/Footer';
function App() {
  

  return (
  
    
    
    <div className="App">
       
      <Navbarr/>
      <Maincover/>
      <PlayerList players={players}/>
      <Footer/>
     
    </div>
  );
}

export default App;
