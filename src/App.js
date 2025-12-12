import logo from './logo.svg';
import './App.css';
import Header from './Header/Header';
import Footer from './footer/Footer';
import Cardname from './Cardname/Cardname';



function App() {
  return (
<div className="container">
    < Header />
    <div className="kotak">
      <Cardname />
    </div>
    < Footer />
   
 </div>
    
  );
}

export default App;
