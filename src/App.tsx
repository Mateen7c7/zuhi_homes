import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Sofas from "./pages/Sofas";
import Wardrobes from "./pages/Wardrobes";
import Beds from "./pages/Beds";
import Benches from "./pages/Benches";
import Dining from "./pages/Dining";
import Interior from "./pages/Interior";
import Maharaj from "./pages/Maharaj";
import Office from "./pages/Office";
import Outdoor from "./pages/Outdoor";
import Recliners from "./pages/Recliners";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sofas" element={<Sofas />} />
          <Route path="/wardrobes" element={<Wardrobes />} />
          <Route path="/beds" element={<Beds />} />
          <Route path="/benches" element={<Benches />} />
          <Route path="/dining" element={<Dining />} />
          <Route path="/interior" element={<Interior />} />
          <Route path="/maharaj" element={<Maharaj />} />
          <Route path="/office" element={<Office />} />
          <Route path="/outdoor" element={<Outdoor />} />
          <Route path="/recliners" element={<Recliners />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
