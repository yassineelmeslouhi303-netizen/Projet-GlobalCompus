import { Routes, Route } from 'react-router-dom';
import Navbar from './Accueil/Navbare';
import Footer from './Accueil/Footer';
import Home from './Pages/Home';
import Assistant from './Pages/Assistant';
import Member2 from './Pages/Membre2/Membre2';


export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      <main className="flex-grow-1 d-flex-column flex">
        <Routes>
          <Route path="/" element={<Home />} />
         <Route path="/assistant IA" element={<Assistant />} />
         <Route path='/etablissements' element={<Member2/>}/>
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

