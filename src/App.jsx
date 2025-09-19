import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Content from "./components/Content"
import HowItWorks from "./components/HowItWorks"
import WhyCasa from "./components/WhyCasa"
import Contact from "./components/Contact"
import Footer,{TopCTA} from "./components/Footer"
import AboutCasa  from "./components/AboutCasa"
import Pricing from "./components/Pricing"



export default function App() {
  return (
    <div className="bg-white">
      <Navbar></Navbar>
      <Hero></Hero>
      <Content></Content>
      <AboutCasa></AboutCasa>
      <HowItWorks></HowItWorks>
      <WhyCasa></WhyCasa>
      <Pricing></Pricing>
      <Contact> </Contact>
      <TopCTA></TopCTA>
      <Footer></Footer>
    </div>
  )
}