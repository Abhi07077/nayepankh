import Header from "./components/Header";
import Hero from "./components/Hero";
import Dedication from "./components/Dedication";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Campaigns from "./components/Campaigns";
import CoreValues from "./components/CoreValues";
import JoinUs from "./components/JoinUs";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

const App = () => {
  return (
    <div className="min-h-screen bg-brand-sand flex flex-col font-sans text-brand-secondary">
      <Header />
      <main className="flex-grow">
        <ScrollReveal direction="none" delay={100}>
          <Hero />
        </ScrollReveal>
        
        <ScrollReveal direction="up" delay={100}>
          <Dedication />
        </ScrollReveal>
        
        <ScrollReveal direction="up" delay={100}>
          <About />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <Gallery />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <Campaigns />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <CoreValues />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <JoinUs />
        </ScrollReveal>
      </main>
      
      <ScrollReveal direction="up" delay={100}>
        <Footer />
      </ScrollReveal>
    </div>
  );
};

export default App;