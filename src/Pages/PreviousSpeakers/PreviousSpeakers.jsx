import React from 'react'
import { Container, Row, Col } from "reactstrap";
import { FaLinkedinIn } from "react-icons/fa";
import { LazyLoadImage } from "react-lazy-load-image-component";
import speaker from '../../data/PreviousSpeakers.json'
import Modal from './Modal'
import SpeakerModal from './SpeakerModal'
import './speakers.css'
export default function PreviousSpeakers() {
  return (
    <React.Fragment>
        <section className='previous_speakers py-5'>
        <Container className="speakers-container">
            <Row className="justify-content-between  align-items-center">
             <Col xs={12} lg={6} md={6}>
                <div className='speakers_title'>
                    <h2 className='text-capitalize'>Previous Speakers</h2>
                </div>               
             </Col>   
             <Col xs={12} lg={6} md={6}>
                <div className='d-flex justify-content-end'>
                    <div className='join_us_btn'>
                        <a href='#' data-bs-toggle="modal" data-bs-target="#joinusnow">Join Us Now</a>
                    </div>
                </div>
             </Col>   
             {speaker.map((speaker, index) => (
  <Col sm={6} md={4} lg={3} xs={6} key={speaker.id || index} className="mt-3 speakers-col">
    <div className="speaker_box overflow-hidden position-relative py-2"  {...(speaker.designation && {'data-bs-toggle': 'modal', 'data-bs-target': `#speakerModal-${speaker.id}` })}>
      <div className="speaker_img">
        <a href="javascript:void(0);">
          <LazyLoadImage src={speaker.image} alt={speaker.name} className="speakers-image" />
        </a>
      </div>
      <div className="linkdin_icon">
        <a href={speaker.linkedin} target="_blank" rel="noopener noreferrer" className="linkedin-icon">
          <FaLinkedinIn />
        </a>
      </div>
      <div className="speaker_info">
      <a href="javascript:void(0);">
          <h3 className="speakers-name">{speaker.name}</h3>
          <p className="speakers-role">{speaker.designation}</p>
        </a>
      </div>
    </div>

    {/* Render modal only if designation exists */}
    {speaker.designation && <SpeakerModal speaker={speaker} />}
  </Col>
))}


            </Row>
        </Container>
        </section>
        <Modal/>
     
    </React.Fragment>
  )
}

