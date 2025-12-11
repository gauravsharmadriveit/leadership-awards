import React from 'react'
import { Container, Row, Col } from "reactstrap";
import './modal.css'
export default function SpeakerModal({ speaker }) {
  if (!speaker?.designation) return null;

  return (
    <div className="modal fade speaker_modal" id={`speakerModal-${speaker.id}`} tabIndex="-1" aria-labelledby={`speakerModalLabel-${speaker.id}`} aria-hidden="true" >
      <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-body">
            <button type="button" className="btn-close" data-bs-dismiss="modal"  aria-label="Close"></button>
            <Container>
              <Row>
                <Col xs={12} sm={12} lg={3} md={4}>
                  <div className='mx-auto d-block'>
                  {speaker.image && (
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="img-fluid rounded mb-0"
                    />
                  )}
                  </div>
                 
                </Col>
                <Col xs={12} sm={12} lg={9} md={8}>
                  <h2 className='mb-0'>{speaker.name}</h2>
                  <h5>{speaker.designation}</h5>
                  {speaker.depreciation && speaker.depreciation.trim() ? speaker.depreciation .trim() .split('\n\n') .map((para, idx) => <p key={idx}>{para}</p>) : <p>No depreciation details available.</p>}
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>
    </div>
  );
}
