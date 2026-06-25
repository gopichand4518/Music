import React, { Fragment } from "react"
import { Nav } from "./Spotify/Nav"
import Section1 from "./Spotify/Section1"
import Section2 from "./Spotify/Section2"
import Section3 from "./Spotify/Section3"
import Footer from "./Spotify/Footer"


function App(){
  return(
    <Fragment>
    <Nav/>
    <Section1/>
    <Section2/>
    <Section3/>
    <Footer/>
    </Fragment>
  )
}export default App

