import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/HomePage";
import WeeklyServicePage from "./pages/WeeklyServicePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/weekly-service" element={<WeeklyServicePage />} />
      </Routes>
    </BrowserRouter>
  );
}