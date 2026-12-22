import './App.css'
import { Link } from 'react-router-dom'
import me from './me_in_san_diego.jpeg'
import githubLogo from './icons/github.svg';
import linkedinLogo from './icons/linkedin.svg';
import cv from './AnanyaBalagere2026.pdf'
import thesis from './Thesis.pdf'

function Home() {
  return (
    <>
      <p className='typewriter'>Hello, world!</p>
      <div className='card'>
      <img src={me} className='me'/>
        <div className='intro'>
          <p> Hello! I'm Ananya Balagere, and I'm a graduate student at UCSD studying Computer Science.
            <br/> I enjoy networked systems, mathematics, and music.
          </p>
          <p>Email: abalagere@ucsd.edu</p>
          <div className='links'>
            <a href='https://www.linkedin.com/in/ananya-balagere/' target='_blank' rel='noopener noreferrer'>
              <img src={linkedinLogo} alt='linkedin' className='icon'/>
            </a>
            <a href='https://github.com/ananyabalagere' target='_blank' rel='noopener noreferrer'>
              <img src={githubLogo} alt='github' className='icon'/>
            </a>
            <a href={cv} target='_blank' rel='noopener noreferrer' className='cv'>CV</a>

            {/* <p className='playground'>playground</p> */}
          </div>
        </div>
      {/*  */}
      </div>
        <p>EDUCATION</p>
        <p>University of California, San Diego: (Expected graduation: 2028)</p>
        <div className='education'>
          <p>M.S. Computer Science</p>
        Sings with the La Jolla Symphony and Chorus
        </div>
        <p>University of California, Santa Cruz: (2022-2026)</p>
        <div className='education'> 
          <p>B.S. Computer Science</p>
          <p>B.S. Mathematical Theory and Computation</p>
          Undergraduate Thesis: <a href={thesis} target='_blank' rel='noopener noreferrer'>Schrödinger’s Equation as an Introduction to Quantum Mechanics</a>
          <br/>Contributed to projects in Dr. Peter Alvaro's lab.
          <br/>Designed a command and data subsystem for a lunar rover at NASA.
          <br/>Tutored computer science and mathematics.
          <br/>Sang with the UCSC Chamber Singers and Opera department.
          <br/>Built robots with Slugbotics.
        </div>
        <p>Lynbrook High School (2018-2022)</p>

        <p style={{ paddingTop: '20px' }}>EXPERIENCE</p>
        <p>Amazon (2x)</p>
        <div className='experience'>
          <p>Software Development Engineer Intern, June - September 2026</p>
          <p>Software Development Engineer Intern, September - December 2025</p>
        </div>
        <p>Apple</p> 
        <div className='experience'>
          <p>Software Engineering Intern, June - September 2025</p>
        </div>
    </>
  )
}

export default Home;