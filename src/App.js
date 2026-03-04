import logo from './logo.svg';
import './App.css';
import { Header } from './components/header.js';
import { Cart } from './components/cart.js';
import { Footer } from './components/footer.js';



function App() {
  return (
    <div className="App ">
      <Header />
      <Cart />
      <Footer />
      
    </div>
  );
}

export default App;
