  import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Privacy from './pages/Privacy';
import Contact from './pages/Contact';
import Cookies from './pages/Cookies';
import Terms from './pages/Terms';

import FAQs from './pages/Faqs';


import Accessanduse from './pages/Accessanduse';
import Team from './pages/Teams';

import HomePage from './pages/Home/Home';
import Disclaimer from './pages/Disclaimer';
import SportsMediaPage from './pages/Services/SportsMediaPage';
import InsightsPage from './pages/Services/InsightsPage';
import SponsorshipPage from './pages/Services/SponsorshipPage';
import SportsTechnologyPage from './pages/Services/SportsTechnologyPage';
import SportsNewsPage from './pages/Services/SportsNewsPage';
import PricingBasic from './pages/PricingBasic';
import PricingPro from './pages/PricingPro';
import PricingEnterprise from './pages/PricingEnterprice';
import DashboardC from './pages/DashboardC';
import Pricing from './pages/Pricing';




function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <Routes>
                  <Route path ='/admin/*' element={<DashboardC />} />
                <Route path="/" element={<HomePage />} />

                <Route path="/about" element={<About />} />
                
                <Route path="/disclaimer" element={<Disclaimer />} />
             
                <Route path="/preservation" element={<Privacy />} />

                <Route path="/access-/-use" element={<Accessanduse />} />
                
                
                <Route path="/contact-us" element={<Contact />} />
             
                <Route path="/faqs" element={<FAQs />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
                <Route path="/teammembers" element={<Team />} />
               
                <Route path="/media" element={<ProtectedRoute> <SportsMediaPage/> </ProtectedRoute>} />
                <Route path="/sponsorship" element={<ProtectedRoute> <SponsorshipPage/> </ProtectedRoute>} />
                <Route path="/insights" element={<ProtectedRoute> <InsightsPage/> </ProtectedRoute>} />
                <Route path="/tech" element={<ProtectedRoute> <SportsTechnologyPage/> </ProtectedRoute>} />

                <Route path="/sports" element={<ProtectedRoute> <SportsNewsPage/> </ProtectedRoute>} />
                <Route path="/news" element={<ProtectedRoute> <SportsNewsPage/> </ProtectedRoute>} />
               
              <Route path="pricing" element={<Pricing />} />
                <Route path="pricing/basic" element={<PricingBasic/>} />
                <Route path="pricing/pro" element={<PricingPro />} />
                <Route path="pricing/enterprise" element={<PricingEnterprise />} />
               

                {/* <Route path="/analytics" element={ <ProtectedRoute> <SportsQA/> </ProtectedRoute>} /> */}
    
    




            
                

                </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;