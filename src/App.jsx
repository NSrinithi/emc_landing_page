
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
import ScrollProgress from "./Component/ScrollProgress"
import Mentor from "./Component/Mentor"
import StudFeedback from "./Component/StudFeedback"
import Logos from "./Component/Logos"
import Questions from "./Component/FAQ"
import AboutOurProgram from "./Component/AboutOurProgram"
import Footer from "./Component/Footer"
function App() {

  return (
    <>
      <ScrollProgress/>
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
      <Mentor/>
      <StudFeedback/>
      <Logos/>
      <Questions/>
      <AboutOurProgram/>
      <Footer/>
    </>
  )
}

export default App
