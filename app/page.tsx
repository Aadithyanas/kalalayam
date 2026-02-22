import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
// import Videos from "./components/Videos";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="bg-black">
      <Navbar />
      <Hero />
      <Gallery />
      {/* <Videos /> */}
      {/* <Stats /> */}
      <Footer />
    </main>
  );
}