/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Tradition from './components/Tradition';
import Menu from './components/Menu';
import Feijoada from './components/Feijoada';
import Pizza from './components/Pizza';
import SoupFestival from './components/SoupFestival';
import SundayLunch from './components/SundayLunch';
import XisPolenta from './components/XisPolenta';
import AmbientGallery from './components/AmbientGallery';
import Delivery from './components/Delivery';
import Events from './components/Events';
import Gallery from './components/Gallery';
import MapSection from './components/MapSection';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  useEffect(() => {
    // Simulate initial asset loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const openReservation = () => setIsReservationOpen(true);

  return (
    <div className="relative overflow-x-hidden">
      <AnimatePresence>
        {loading && <Preloader key="preloader" />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar onOpenReservation={openReservation} />
          <main>
            <Hero onOpenReservation={openReservation} />
            <Marquee />
            <Tradition />
            <Menu />
            <Feijoada onOpenReservation={openReservation} />
            <Pizza onOpenReservation={openReservation} />
            <SoupFestival onOpenReservation={openReservation} />
            <SundayLunch onOpenReservation={openReservation} />
            <XisPolenta />
            <AmbientGallery />
            <Gallery />
            <Delivery />
            <Events />
            <MapSection />
          </main>
          <Footer />
          <ReservationModal 
            isOpen={isReservationOpen} 
            onClose={() => setIsReservationOpen(false)} 
          />
        </>
      )}
    </div>
  );
}

