import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

// pages
import Homepage from "./pages/Homepage";
import TutorPage from "./pages/TutorPage";
import HenriqueProjectPage from "./pages/HenriqueProjectPage";
import NotFoundPage from "./pages/NotFoundPage";

//styles
import "./styles/main.scss";

// Components
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import WhatsappFixed from "./components/WhatsappFixed";

function App() {
  return (
    <main className="master">
      <WhatsappFixed />
      <NavBar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/explicador/:tutorName" element={<TutorPage />} />
        <Route path="/projeto/:projectName" element={<HenriqueProjectPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
