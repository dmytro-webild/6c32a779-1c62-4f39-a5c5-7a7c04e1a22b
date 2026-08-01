import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import WeeklyRemovalPage from "./pages/WeeklyRemovalPage";
import FortnightlyRemovalPage from "./pages/FortnightlyRemovalPage";
import OneTimeCleanupPage from "./pages/OneTimeCleanupPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/weekly-removal" element={<WeeklyRemovalPage />} />
        <Route path="/fortnightly-removal" element={<FortnightlyRemovalPage />} />
        <Route path="/one-time-cleanup" element={<OneTimeCleanupPage />} />
      </Routes>
    </BrowserRouter>
  );
}