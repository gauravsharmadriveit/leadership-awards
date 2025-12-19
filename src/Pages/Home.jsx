import React from 'react'
import Navbar from '../Component/Navbar/Navbar'
import HomeSlider from './HomeSlider'
import HomeContent from './HomeContent'
import Goals from '../Pages/Goals/Goals'
import Leadership  from '../Pages/Leadership/Leadership'
import Honour from './GuestHonour/Honour'
// import HomeCounter from './HomeCounter'
import EventsList from './EventsList/EventsList'
// import Upcomingevents from './Upcomingevents';
// import Attend from './Attend/Attend'
// import PreviousSpeakers from './PreviousSpeakers/PreviousSpeakers'
// import Clients from './Clientssays/Clients'
import Footer from '../Component/Footer/Footer'
export default function Home() {
  return (
    <React.Fragment>
     <Navbar />
     <main className='homemain-bg'>           
        <HomeSlider/>  
        <HomeContent/> 
        <Goals/>
        <Leadership/>
        <Honour/>
        <EventsList/>   
        {/* <HomeCounter/> 
        <EventsList/>        
        <Upcomingevents/>
        <Attend/>
        <PreviousSpeakers/>
        <Clients/> */}
        <Footer/>
     </main>
    </React.Fragment>
  )
}
