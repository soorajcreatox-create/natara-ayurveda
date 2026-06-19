import React from 'react';
import MainSection from './components/MainSection';
import FooterSection from './components/FooterSection';

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f0ede5]">
      {/* 
        Main content sits above the footer.
        The solid background and z-index ensure it obscures the fixed footer underneath 
        until the user scrolls to the bottom.
      */}
      <main className="relative z-10 w-full bg-[#faf8f4] shadow-2xl rounded-b-2xl md:rounded-b-[3rem] border-b border-black/5">
        <MainSection />
      </main>
      
      <FooterSection />
    </div>
  );
}

export default App;
