import React from 'react';
import NavbarPro from './components/NavbarPro';
import HeroPro from './components/HeroPro';
import AboutPro from './components/AboutPro';
import SkillsPro from './components/SkillsPro';
import ProjectsPro from './components/ProjectsPro';
import ArticlesPro from './components/ArticlesPro';
import ExperiencePro from './components/ExperiencePro';
import AwardsPro from './components/AwardsPro';
import ContactPro from './components/ContactPro';
import FooterPro from './components/FooterPro';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <a className="skip" href="#home">Skip to content</a>
      <NavbarPro />
      <main>
        <HeroPro />
        <SkillsPro />
        <ArticlesPro />
        <ExperiencePro />
        <AboutPro />
        <ProjectsPro />
        <AwardsPro />
        <ContactPro />
      </main>
      <FooterPro />
    </ThemeProvider>
  );
}

export default App;
