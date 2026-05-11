import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import Navbar from './Components/Navbar';


function App() {
  const appStyles = {
    backgroundColor: "#ffffff",
    scrollBehavior: "smooth" as const, 
  };

  return (
    <div style={appStyles}>
      <Navbar /> 

      <section id="home">
        <Home />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="contact">
        <Contact />
      </section>
      
      <Footer />
    </div>
  );
}

export default App;
  