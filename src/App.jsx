import { Routes, Route } from "react-router-dom";
import LandingPage from "./components/landingPage";
import SurprisePage from "../src/components/SuprisePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/surprise" element={<SurprisePage />} />
    </Routes>
  );
}