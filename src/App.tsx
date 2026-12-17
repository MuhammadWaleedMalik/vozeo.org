  import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import About from './views/About';
import Login from './views/Login';
import Signup from './views/Signup';
import Privacy from './views/Privacy';
import Contact from './views/Contact';
import Cookies from './views/Cookies';
import Terms from './views/Terms';

import FAQs from './views/Faqs';


import Accessanduse from './views/Accessanduse';
import Team from './views/Teams';

import HomePage from './views/Home/Home';
import Disclaimer from './views/Disclaimer';
import SportsMediaPage from './views/Services/SportsMediaPage';
import InsightsPage from './views/Services/InsightsPage';
import SponsorshipPage from './views/Services/SponsorshipPage';
import SportsTechnologyPage from './views/Services/SportsTechnologyPage';
import SportsNewsPage from './views/Services/SportsNewsPage';
import PricingBasic from './views/PricingBasic';
import PricingPro from './views/PricingPro';
import PricingEnterprise from './views/PricingEnterprice';
import DashboardC from './views/DashboardC';
import Pricing from './views/Pricing';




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