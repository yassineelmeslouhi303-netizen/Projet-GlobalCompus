import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './Accueil/Navbare';
import Footer from './Accueil/Footer';
import Home from './Pages/Home';
import Assistant from './Pages/Assistant';

import Member2 from './Pages/Membre2/Membre2';
import Membre3 from './Membre3';
import Campus from './Pages/Campus';

export default function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/assistant" element={<Assistant />} />

            {/* Membre 2 */}
            <Route path="/etablissements" element={<Member2 />} />
            <Route path="/pays" element={<Member2 />} />

            {/* Membre 3 */}
            <Route path="/formations" element={<Membre3 section="formations" />} />
            <Route path="/bourses" element={<Membre3 section="bourses" />} />
            <Route path="/comparateur" element={<Membre3 section="comparateur" />} />

            {/* Membre 4 */}
            <Route path="/vie-campus" element={<Campus />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
origin/feature/vie-campus
