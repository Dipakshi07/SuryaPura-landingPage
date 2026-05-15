import React from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

// Pages
import Hero from "./components/Hero";
import Services from "./components/Services";
import Stats from "./components/Stats";
import SocialPosts from "./components/SocialPosts";
import Leader from "./components/Leader";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Services />
              <Stats />
              <SocialPosts />
              <Leader />
              <Footer />
            </>
          }
        />

        {/* Services Page */}
        <Route
          path="/services"
          element={<Services />}
        />

        {/* Stats Page */}
        <Route
          path="/stats"
          element={<Stats />}
        />

        {/* Social Posts Page */}
        <Route
          path="/socialposts"
          element={<SocialPosts />}
        />

        {/* Leader Page */}
        <Route
          path="/leader"
          element={<Leader />}
        />

        {/* Contact/Footer Page */}
        <Route
          path="/contact"
          element={<Footer />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;