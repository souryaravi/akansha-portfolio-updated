import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CaseStudy from "./pages/CaseStudy";
import KireizCaseStudy from "./pages/KireizCaseStudy";
import OtykenCaseStudy from "./pages/OtykenCaseStudy";
import NotFound from "./pages/NotFound";
import FloatingNav from "./components/FloatingNav";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <FloatingNav />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/case-study/scaling-review" element={<CaseStudy />} />
          <Route path="/case-study/kireiz-form-space" element={<KireizCaseStudy />} />
          <Route path="/case-study/otyken" element={<OtykenCaseStudy />} />
          <Route path="/case-study/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
