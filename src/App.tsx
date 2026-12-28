import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CapSure from "./pages/CapSure";
import Coffee from "./pages/Coffee";
import FixMyFeed from "./pages/FixMyFeed";
import LoadPilot from "./pages/LoadPilot";
import VideoQA from "./pages/VideoQA";
import Needle from "./pages/Needle";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/loadpilot" element={<LoadPilot />} />
          <Route path="/needle" element={<Needle />} />
          <Route path="/capsure" element={<CapSure />} />
          <Route path="/fixmyfeed" element={<FixMyFeed />} />
          <Route path="/coffee" element={<Coffee />} />
          <Route path="/video-qa" element={<VideoQA />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
