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
import { AuthProvider } from "./lib/auth";
import { PageTracker } from "./components/PageTracker";
import { Login, Register, ForgotPassword, Account, RequireAuth } from "./pages/Auth";

const demo=(import.meta as any).env.VITE_ENABLE_DEMO_PAGES === "true" && (import.meta as any).env.DEV;
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
    <AuthProvider>
    <Router>
      <div className="min-h-screen flex flex-col relative">
        <SideAnimations />
        <PageTracker />
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/stories" element={<Stories/>} />
            <Route path="/stories/:id" element={<StoryDetail/>} />
            <Route path="/membership" element={demo ? <Membership/> : <Navigate to="/about" replace/>} />
            <Route path="/shop" element={demo ? <Shop/> : <Navigate to="/about" replace/>} />
            <Route path="/newsletter" element={demo ? <Newsletter/> : <Navigate to="/about" replace/>} />
            <Route path="/contact" element={demo ? <Contact/> : <Navigate to="/about" replace/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/forgot-password" element={<ForgotPassword/>} />
            <Route path="/reset-password" element={<Navigate to="/forgot-password" replace/>} />
            <Route path="/account" element={<RequireAuth><Account/></RequireAuth>} />
          <Route path="*" element={<section className="max-w-7xl mx-auto px-6 py-20"><h1>Page not found</h1></section>}/>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
    </AuthProvider>
    </MotionConfig>
  );
}