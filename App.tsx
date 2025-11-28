import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Chapter1 } from './components/Chapter1';
import { Chapter2 } from './components/Chapter2';
import { Chapter3 } from './components/Chapter3';
import { Chapter4 } from './components/Chapter4';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-stone-50 text-stone-900 min-h-screen">
      <Navigation />
      
      <main>
        <Hero id="hero" />
        <Chapter1 id="chapter1" />
        <Chapter2 id="chapter2" />
        <Chapter3 id="chapter3" />
        <Chapter4 id="chapter4" />
      </main>

      <Footer />
    </div>
  );
}

export default App;