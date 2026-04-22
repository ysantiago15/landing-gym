import { useEffect, useState } from 'react';
import '../src/style/tailwind.css'
import './App.css'
import Header from './page/header';
import Hero from './page/hero';
import PrecioTabla from './page/precioTabla';
import Footer from './page/footer';
// import AppRouter from './router/AppRouter';

function App() {
  return (
    <div className='w-screen h-screen overflow-x-hidden'>
      <Header />
      <Hero />
      <PrecioTabla />
      <Footer />
    </div>
  )
}

export default App;
