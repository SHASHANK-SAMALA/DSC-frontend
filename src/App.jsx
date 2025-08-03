
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState,useEffect } from "react";
import Index from "./components/pages/Index";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import NotFound from "./components/pages/NotFound";
import ScrollToTop from "./ScrollToTop";
import Hero from "./components/ui/Hero";
import Chat from "./components/pages/Chat";

const queryClient = new QueryClient();

const App = () => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("currentUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser && !user) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  return (
  <QueryClientProvider client={queryClient}>
      <BrowserRouter>
      <ScrollToTop/>
        <Routes>
          <Route path="/" element={<Hero user={user} setUser={setUser} />} />
          <Route path="/chat" element={<Chat user={user}  />} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
  </QueryClientProvider>
  )
};

export default App;