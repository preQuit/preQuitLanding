import Hero from './components/Hero';
import Nav from './components/Nav';
import Sections, { Footer } from './components/Sections';

const Page = () => (
  <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Nav />
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Sections />
    </main>
    <Footer />
  </>
);

export default Page;
