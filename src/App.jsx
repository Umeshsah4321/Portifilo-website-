import { useEffect } from 'react';
import Home from './pages/Home';
import Loader from './components/Loader';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  return (
    <>
      <Loader />
      <CustomCursor />
      <ScrollProgress />
      <Home />
      <BackToTop />
    </>
  );
}

export default App;
