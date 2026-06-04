import { useState, useCallback } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import WhoWeHelp from "./components/WhoWeHelp.jsx";
import Services from "./components/Services.jsx";
import Impact from "./components/Impact.jsx";
import Stories from "./components/Stories.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Partners from "./components/Partners.jsx";
import FinalCTA from "./components/FinalCTA.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppChat from "./components/WhatsAppChat.jsx";
import BookingModal from "./components/BookingModal.jsx";

export default function App() {
  const [booking, setBooking] = useState(false);
  const openBooking = useCallback(() => setBooking(true), []);
  const closeBooking = useCallback(() => setBooking(false), []);

  return (
    <>
      <Nav onBook={openBooking} />
      <main>
        <Hero onBook={openBooking} />
        <WhoWeHelp onBook={openBooking} />
        <Services />
        <Impact />
        <Stories />
        <WhyChooseUs />
        <Partners />
        <FinalCTA onBook={openBooking} />
      </main>
      <Footer />
      <WhatsAppChat />
      <BookingModal open={booking} onClose={closeBooking} />
    </>
  );
}
