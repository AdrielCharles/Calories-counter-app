import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import SplashScreen from "./pages/SplashScreen";
import WelcomeScreen from "./pages/WelcomeScreen";
import SignUpScreen from "./pages/auth/SignUpScreen";
import EatingFrequencyScreen from "./pages/onboarding/EatingFrequencyScreen";
import LastEatTimeScreen from "./pages/onboarding/LastEatTimeScreen";
import DietPatternScreen from "./pages/onboarding/DietPatternScreen";
import GenderScreen from "./pages/onboarding/GenderScreen";
import HeightWeightScreen from "./pages/onboarding/HeightWeightScreen";
import DashboardScreen from "./pages/DashboardScreen";
import StatisticsScreen from "./pages/StatisticsScreen";
import ScanScreen from "./pages/ScanScreen";
import SettingsScreen from "./pages/SettingsScreen";
import EditProfileScreen from "./pages/EditProfileScreen";
import MealDetailScreen from "./pages/MealDetailScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="screen-container items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" /></div>;
  if (!user) return <Navigate to="/welcome" replace />;
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/welcome" element={<WelcomeScreen />} />
            <Route path="/auth/signup" element={<SignUpScreen />} />
            <Route path="/onboarding/eating-frequency" element={<EatingFrequencyScreen />} />
            <Route path="/onboarding/last-eat-time" element={<LastEatTimeScreen />} />
            <Route path="/onboarding/diet-pattern" element={<DietPatternScreen />} />
            <Route path="/onboarding/gender" element={<GenderScreen />} />
            <Route path="/onboarding/height-weight" element={<HeightWeightScreen />} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardScreen /></ProtectedRoute>} />
            <Route path="/statistics" element={<ProtectedRoute><StatisticsScreen /></ProtectedRoute>} />
            <Route path="/scan" element={<ProtectedRoute><ScanScreen /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><SettingsScreen /></ProtectedRoute>} />
            <Route path="/settings/edit-profile" element={<ProtectedRoute><EditProfileScreen /></ProtectedRoute>} />
            <Route path="/meal/:id" element={<ProtectedRoute><MealDetailScreen /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
