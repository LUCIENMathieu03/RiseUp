import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import Home from "./pages/Home/Home";
import SupportCommunication from "./pages/SupportCommunication/SupportCommunication";
import PersonnalisationTextile from "./pages/PersonnalisationTextile/PersonnalisationTextile";
import CommunityManagement from "./pages/CommunityManagement/CommunityManagement";
import IdentiteVisuelle from "./pages/IdentiteVisuelle/IdentiteVisuelle";
import Consulting from "./pages/Consulting/Consulting";
import VotreProjet from "./pages/VotreProjet/VotreProjet";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/support-communication" element={<SupportCommunication />} />
        <Route path="/broderie" element={<PersonnalisationTextile />} />
        <Route path="/community-management" element={<CommunityManagement />} />
        <Route path="/identite-visuelle" element={<IdentiteVisuelle />} />
        <Route path="/consulting" element={<Consulting />} />
        <Route path="/votre-projet" element={<VotreProjet />} />
      </Routes>
    </>
  );
}

export default App;
