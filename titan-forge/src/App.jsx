import './App.css';
import Navbar from './sections/Navbar';
import Home from './sections/Home';
import About from './sections/About';
import Trainer from './sections/Trainer';
import Environment from './sections/Environment';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="tf-app">
      <Navbar />
      <Home />
      <About />
      <Trainer />
      <Environment />
      <Footer />
    </div>
  );
}

export default App;
