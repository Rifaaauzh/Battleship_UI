import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MenuPage   from "./pages/MenuPage";
import GamePage   from "./pages/GamePage";
import ResultPage from "./pages/ResultPage";

function Background() {
  return (
    <div style={{ position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden" }}>
      <div style={{ position:"absolute",inset:0,background:"linear-gradient(168deg,#dff0fb 0%,#c8e2f5 45%,#b2d3ec 100%)" }}/>
      <div style={{ position:"absolute",inset:0,opacity:0.052,backgroundImage:"radial-gradient(circle,#3575b2 1.5px,transparent 0)",backgroundSize:"32px 32px" }}/>
      <svg style={{ position:"absolute",bottom:0,width:"100%",opacity:0.11 }} viewBox="0 0 1440 150" preserveAspectRatio="none">
        <path d="M0,75C360,125,720,25,1080,75C1260,105,1385,48,1440,75L1440,150L0,150Z" fill="#4a90c4"/>
        <path d="M0,105C300,52,660,142,960,92C1150,58,1315,125,1440,100L1440,150L0,150Z" fill="#3878b2" opacity="0.5"/>
      </svg>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Background />
      <div style={{ position:"relative",zIndex:1 }}>
        <Routes>
          <Route path="/"       element={<MenuPage />} />
          <Route path="/game"   element={<GamePage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="*"       element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
