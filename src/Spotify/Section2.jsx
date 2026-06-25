import React from 'react'
import "../Spotify/Section2.css"
import logo1 from "../assets/1.png"
import logo2 from "../assets/2.png"
import logo3 from "../assets/3.png"
import logo4 from "../assets/4.png"

const Section2 = () => {
  return (
    <>
    <section id='section2'>
      <main id='sub-section2'>
        <h1 id='heading'>Soundtrack your study</h1>
        <ol id='first-ol'>
          <li><img src={logo1} alt="" /></li>


          <li><img src={logo2} alt="" /></li>


          <li><img src={logo3} alt="" /></li>

            
          <li><img src={logo4} alt="" /></li>

        </ol>

              <ol id='second-ol'>
                <div>
                <h1 style={{marginTop:"-25px"}}>Ad-free music listening</h1>
                <p>Study til sunset. Dance til dawn</p>
              </div>


              <div>
                <h1 style={{marginLeft:"20px"}}>Listen offline</h1>
                <p>Never worry about data again,</p>
                <span style={{paddingLeft:"25px", lineHeight:"30px"}}>wherever you are.</span>
              </div>

              <div>
                <h1>Music for every moment</h1>
                <p style={{textIndent:"60px"}}>Millions of songs, amazing</p>
                <p style={{paddingLeft:"6em",lineHeight:"14px"}}>playlists.</p>
                </div>

            <div>
              <h1>Easy on the ears</h1>
              <p style={{textIndent:"-4px"}}>Premium packs even more sound</p>
              <p style={{textIndent:"35px"}}>quality into every song.</p>
              </div>
                </ol>
      </main>

    </section>
    </>
  )
}

export default Section2