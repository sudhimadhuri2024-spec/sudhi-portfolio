import Projects from "./components/Projects"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Certification from "./components/Certification"
import Contact from "./components/Contact"
import Resume from "./components/Resume"
function App(){

return(

<div className="bg-slate-900 text-white">

<Navbar/>

<Hero/>

<About/>

<Skills/>

<Projects/>

<Resume/>

<Certification/>

<Contact/>

</div>

)

}

export default App