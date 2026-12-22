import { Routes, Route } from 'react-router-dom';
import Navbar from './Accueil/Navbare';
import Footer from './Accueil/Footer';
import Home from './Pages/Home';
import Assistant from './Pages/Assistant';


export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      <main className="flex-grow-1 d-flex-column flex">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Routes>
          <Route path="/" element={<Assistant />} />
        </Routes>
        
      </main>
      <Assistant />
      <Footer />
    </div>
  );
}

