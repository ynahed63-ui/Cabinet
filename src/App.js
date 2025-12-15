import { BrowserRouter, Routes, Route } from "react-router-dom";

import RendezVous from "./pages/RendezVous";
import AjouterRdv from "./pages/AjouterRDV";

import Consultations from "./pages/Consultations";
import AjouterConsultation from "./pages/AjouterConsultation";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/rendez-vous" element={<RendezVous />} />
        <Route path="/rendez-vous/ajouter" element={<AjouterRdv />} />

  
        <Route path="/consultations" element={<Consultations />} />
        <Route path="/consultations/ajouter" element={<AjouterConsultation />} />
      </Routes>
    </BrowserRouter>
  );
}
