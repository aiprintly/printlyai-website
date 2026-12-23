import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import PrintFlow from './components/PrintFlow.jsx';
import Problem from './components/Problem.jsx';
import Benefits from './components/Benefits.jsx';
import SmartEditRoadmap from './components/SmartEditRoadmap.jsx';
import Pricing from './components/Pricing.jsx';
import TrustAndFAQ from './components/TrustAndFAQ.jsx';
import DemoForm from './components/DemoForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="page" id="top">
      <Header />
      <main>
        <Hero />
        <PrintFlow />
        <Problem />
        <Benefits />
        <SmartEditRoadmap />
        <Pricing />
        <TrustAndFAQ />
        <DemoForm />
      </main>
      <Footer />
    </div>
  );
}
