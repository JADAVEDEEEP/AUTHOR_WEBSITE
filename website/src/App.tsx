import { MotionConfig } from "motion/react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SideAnimations } from "./components/SideAnimations";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Books } from "./pages/Books";
import { BookDetail } from "./pages/BookDetail";
import { Stories } from "./pages/Stories";
import { StoryDetail } from "./pages/StoryDetail";
import { Membership } from "./pages/Membership";
import { Shop } from "./pages/Shop";
import { Newsletter } from "./pages/Newsletter";
import { Contact } from "./pages/Contact";

const demo=(import.meta as any).env.VITE_ENABLE_DEMO_PAGES === "true" && (import.meta as any).env.DEV;
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
    <Router>
      <div className="min-h-screen flex flex-col relative">
        <SideAnimations />
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/stories" element={demo ? <Stories/> : <Navigate to="/about" replace/>} />
            <Route path="/stories/:id" element={demo ? <StoryDetail/> : <Navigate to="/about" replace/>} />
            <Route path="/membership" element={demo ? <Membership/> : <Navigate to="/about" replace/>} />
            <Route path="/shop" element={demo ? <Shop/> : <Navigate to="/about" replace/>} />
            <Route path="/newsletter" element={demo ? <Newsletter/> : <Navigate to="/about" replace/>} />
            <Route path="/contact" element={demo ? <Contact/> : <Navigate to="/about" replace/>} />
          <Route path="*" element={<section className="max-w-7xl mx-auto px-6 py-20"><h1>Page not found</h1></section>}/>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
    </MotionConfig>
  );
}