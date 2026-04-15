/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LawAreas from "./components/LawAreas";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <LawAreas />
        <About />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
