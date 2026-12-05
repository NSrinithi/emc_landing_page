import AlumniSection from "./components/AluminiSection"
import CompaniesSection from "./components/CompaniesSection"
import HeroSection from "./components/HeroSection"
import Navbar from "./components/Navbar"
import VideoSection from "./components/VideoSection"
import About from "./middle/About"
import Achievements from "./middle/Achievements"
import Enrollments from "./middle/Enrollments"
import Learning from "./middle/Learning"
import WhoShouldJoin from "./middle/WhoShouldJoin"
function App() {

  return (
    <>
      <Navbar />
      <HeroSection />
      <VideoSection />
      <CompaniesSection />
      <AlumniSection />
      <About />
      <Achievements />
      <Enrollments />
      <Learning />
      <WhoShouldJoin />
    </>
  )
}

export default App
