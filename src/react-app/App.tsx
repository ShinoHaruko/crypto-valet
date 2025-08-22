import { BrowserRouter as Router, Routes, Route } from "react-router";
import { AuthProvider } from "@getmocha/users-service/react";
import HomePage from "@/react-app/pages/Home";
import AuthCallbackPage from "@/react-app/pages/AuthCallback";
import ProfileSetupPage from "@/react-app/pages/ProfileSetup";
import DashboardPage from "@/react-app/pages/Dashboard";
import BuySellPage from "@/react-app/pages/BuySell";
import SwapPage from "@/react-app/pages/Swap";
import StakePage from "@/react-app/pages/Stake";
import ExplorePage from "@/react-app/pages/Explore";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/profile-setup" element={<ProfileSetupPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/buy-sell" element={<BuySellPage />} />
          <Route path="/swap" element={<SwapPage />} />
          <Route path="/stake" element={<StakePage />} />
          <Route path="/explore" element={<ExplorePage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
