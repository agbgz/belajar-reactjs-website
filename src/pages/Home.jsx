import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../styles/Home.css'
import { homeSection } from '../data/HomeSection'  
import parse from 'html-react-parser'
import { courseSection } from '../data/CourseSection'
import { tutorsSection, tutorList } from '../data/TutorSection'
import { partnersSection, partnersList } from '../data/PartnersSection'
import { contactSection } from '../data/ContactSection'
import Tutors from '../components/Tutors'
import Partners from '../components/Partners'
import Contact from '../components/Contact'


function Home() {
  return (
    <>
      <Navbar />
      <div className='wrapper'> 
        {/* home  */}
        <section id="home">
            <img src={homeSection.image} />
            <div className="kolom">
                {parse(homeSection.content)}
            </div>
        </section>
        {/* online course  */}
        <section id="course">
            <div className="kolom">
                {parse(courseSection.content)}
            <img src={courseSection.image} />   
            </div>
        </section>
        {/* Tutors  */}
        <section id="tutors">
            <div className="tengah">
                <div className="kolom">
                    {parse(tutorsSection.content)}
                    
                </div>
                <Tutors tutorList={tutorList} />
            </div>
        </section>
        {/* Partners */}
        <section id="partners">
            <div className="tengah">
                <div className="kolom">
                    {parse(partnersSection.content)}
                </div>
                <Partners partnersList={partnersList} />
            </div>
        </section>
      </div>
      <Contact contactSection={contactSection}/>
      <Footer /> 
    </>
  )
}

export default Home
