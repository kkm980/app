import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "@/pages/Home";
import Editor from "@/pages/Editor";
import PostView from "@/pages/PostView";
import Navbar from "@/components/layout/Navbar";
import Background from "@/components/layout/Background";
import ThemeManager from "@/components/theme/ThemeManager";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="App relative min-h-screen">
      <ThemeManager />
      <Background />
      <BrowserRouter>
        <Navbar />
        <main className="relative z-10 pt-28 pb-24 px-6 md:px-12 lg:px-24">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/editor" element={<Editor />} />
              <Route path="/editor/:id" element={<Editor />} />
              <Route path="/post/:id" element={<PostView />} />
            </Routes>
          </AnimatePresence>
        </main>
      </BrowserRouter>
      <Toaster position="bottom-right" />
    </div>
  );
}

export default App;
