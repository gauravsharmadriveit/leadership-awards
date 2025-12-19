import React from 'react'
import {Col , Container ,Row  } from'reactstrap';
import {Card, CardImg, CardBody, CardTitle, CardText, Button } from "reactstrap";
import { FaCalendarAlt   } from "react-icons/fa";
import EventsData from "../data/EventsData.json";
import { LazyLoadImage } from "react-lazy-load-image-component";
export default function Upcomingevents() {
  return (
    <React.Fragment>
        


  <section className='awards_section'>
    <div className='bg-overlay'/>
  {/* <Container>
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
  </Container> */}
  <Container>
    <Row className='justify-content-center'>
      {EventsData.map((eventdata, index)=>(<Col key={index} lg={3} md={6} sm={12}>
          <Card className={`award_card position-relative mb-4 ${index % 2 === 0 ? "odd-card" : "even-card"}`}>
      {/* Card Image */}
      <CardImg className='award_image'
        src={eventdata.img}
        alt='Awards Programmes' 
      />

      {/* Card Body */}
      <CardBody className='award_content' style={{padding: 0, marginTop: '25px', }}>
        <p className='award-time d-flex align-items-center gap-2'><FaCalendarAlt /> {eventdata.date}</p>
        <h4 className='mb-0'><a href={eventdata.link}>{eventdata.name}</a></h4>
      </CardBody>
    </Card>
      </Col>))}
    </Row>
  </Container>

</section>
                
    </React.Fragment>
  )
}
