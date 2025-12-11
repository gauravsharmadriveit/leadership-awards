import React from 'react';
import { Container, Row, Col } from "reactstrap";
import Iframe from 'react-iframe';

export default function Clients() {
  const videos = [  
    {
      id: 1,     
      url: "https://www.youtube.com/embed/-I9LTKW1D00?si=lwDAn22gU5wy1liU"
    },
    {
      id: 2,     
      url: "https://www.youtube.com/embed/svdA4FLn7BU?si=XWBo3tXhkqI2HNhY"
    },
    {
      id: 3,     
      url: "https://www.youtube.com/embed/LQINTEOSWWo?si=o0zFsR433IXirz2r"
    },
    {
      id: 2,     
      url: "https://www.youtube.com/embed/7Ch8iRWkRh0?si=BGYfmkYNi4f6JZNy"
    }
  ];

  return (
    <React.Fragment>
      <section className='clientsays py-5'>
        <Container>
          <Row>
            <Col lg='12'>
              <h2 className='text-center mb-4'>What Clients Say</h2>
            </Col>

            {videos.map((video, index) => (
              <Col key={video.id || index} xl={6} lg={6} sm={12}>
                <div className="iframe_video mt-3 mb-2">
                   <Iframe url= {video.url} frameBorder="0" width="100%" height="300px" className='rounded' allowFullScreen/>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </React.Fragment>
  );
}
