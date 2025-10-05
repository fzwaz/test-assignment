import React from 'react'
import CallToAction from './component/CallToAction'
import Footer from './component/Footer'
import EventDetails from './component/EventDetails'
import Header from './component/Header'
import Schedule from './component/Schedule'
import Speakers from './component/Speakers'

function app() {
  return (
    <section>
        <CallToAction/>
        <Footer/>
        <EventDetails/>
        <Speakers/>
        <Schedule/>
        <Header/>
    </section>
  )
}

export default app
