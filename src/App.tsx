import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Methods from "./pages/Methods";
import WorkingMemory from "./pages/methods/WorkingMemory";
import Reasoning from "./pages/methods/Reasoning";
import Attention from "./pages/methods/Attention";
import Foundations from "./pages/Foundations";
import Sleep from "./pages/foundations/Sleep";
import Nutrition from "./pages/foundations/Nutrition";
import Exercise from "./pages/foundations/Exercise";
import Tools from "./pages/Tools";
import Community from "./pages/Community";
import Resources from "./pages/Resources";
import FAQ from "./pages/FAQ";
import GettingStarted from "./pages/GettingStarted";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/methods" element={<Methods />} />
          <Route path="/methods/working-memory" element={<WorkingMemory />} />
          <Route path="/methods/reasoning" element={<Reasoning />} />
          <Route path="/methods/attention" element={<Attention />} />
          <Route path="/foundations" element={<Foundations />} />
          <Route path="/foundations/sleep" element={<Sleep />} />
          <Route path="/foundations/nutrition" element={<Nutrition />} />
          <Route path="/foundations/exercise" element={<Exercise />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/community" element={<Community />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
