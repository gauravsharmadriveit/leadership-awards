import React from 'react'
import {Col , Container ,Row  } from'reactstrap';
import { FaCalendarAlt   } from "react-icons/fa";
import EventsData from "../data/EventsData.json";
import { LazyLoadImage } from "react-lazy-load-image-component";
export default function Upcomingevents() {
  return (
    <React.Fragment>
        


  <section className='bg-white awards_section py-5'>
  <Container>
    <Row className='justify-content-center'>
      <Col xs="12">
        <div className='award_title text-center mb-5'>
          <h2>Upcoming Events</h2>
        </div>
      </Col>
      {EventsData.length > 0 ? (
        EventsData.map((event, index) => (
          <Col xs="12" md="6" lg="4" key={index}>
            <div className='award_card mt-3'>
            <a href={event.link} target="_blank" rel="noopener noreferrer">
              <div className='award_cover'>
                <div className='award_image'>
                  <LazyLoadImage src={event.img} className='w-100' alt='Awards Programmes' />
                </div>
                <div className='award_content pb-3 mt-3'>
                  <span><FaCalendarAlt /> {event.date}</span>
                  <h4 className='mb-1'>
                    
                      {event.name}
                   
                  </h4>
                </div>
              </div>
              </a>
            </div>
          </Col>
        ))
      ) : (
        <Col xs="12">
          <p className='text-center'>No upcoming events at the moment.</p>
        </Col>
      )}
    </Row>
  </Container>
</section>
                
    </React.Fragment>
  )
}
