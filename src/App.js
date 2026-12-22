import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Accueil/Navbare';
import Footer from './Accueil/Footer';
import Home from './Pages/Home';
import Assistant from './Pages/Assistant';
import Member2 from './Pages/Membre2/Membre2';
import Membre3 from './Membre3';

export default function App() {
  return <BrowserRouter><div className="d-flex flex-column min-vh-100"><Navbar /><main className="flex-grow-1"><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/assistant" element={<Assistant />} />
    <Route path="/etablissements" element={<Member2 />} />
    <Route path="/pays" element={<Member2 />} />
    <Route path="/formations" element={<Membre3 section="formations" />} />
    <Route path="/bourses" element={<Membre3 section="bourses" />} />
    <Route path="/comparateur" element={<Membre3 section="comparateur" />} />
  </Routes></main><Footer /></div></BrowserRouter>;
}
