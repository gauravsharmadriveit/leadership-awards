import React, { useState } from 'react';
import { Container, Row, Col } from 'reactstrap';
import { LazyLoadImage } from "react-lazy-load-image-component";
import  Award  from '../assets/about.svg';


export default function HomeContent() {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleReadMore = () => setIsExpanded(!isExpanded);

  const fullText = `
    The Asian Banker Leadership Achievement Awards Programme is widely acknowledged by the financial services industry as the highest possible accolade available to professionals in the industry globally.

    Until these awards, most award recognitions were for institutions and the role of individual excellence in an increasingly complex industry was not sufficiently understood. We know today that the shape and direction of the largest institutions and the smallest processes are dependent on the calibre of the individuals entrusted to them, and we recognise them through this award programme.

    The programme is anchored by a panel of global leaders and subject matter experts as advisors. The selection process is a rigorous one, completed over several months and involving feedback and interviews with all constituents who are in a position to comment on the candidates. All of these make this a world-class evaluation programme, and the insights gained from the programme are published in an annual report.

    The award ceremony is held in conjunction with The Asian Banker Future of Finance Summit, undisputedly the largest annual gathering of professionals in the financial services industry in the Asia Pacific region.

  `;

  const paragraphArray = fullText.trim().split('\n\n');
  const visibleParagraphs = isExpanded ? paragraphArray : paragraphArray.slice(0, 3);

  return (
    <>
    <section className='bgsectioncolor py-5'>
      <Container>
        <Row className='justify-content-center align-items-center'>
          <Col sm="12" md="6" lg="7">
            <div className='home_title'>
              <h1>Celebrating, Inspiring  <span>Leadership For Future Generation</span></h1>
            </div>
          
            <div className='content'>
              {visibleParagraphs.map((para, index) => (
                <p key={index}>{para.trim()}</p>
              ))}
              {paragraphArray.length > 3 && (
                <div className='mt-0 d-block'>
                  <a
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    toggleReadMore();
                  }}
                  className='readmorelink'
                >
                  {isExpanded ? 'Read Less' : 'Read More'}
                </a>
                </div>
              )}
            </div>
          </Col>
          <Col sm="12" md="6" lg="5">
              <div className=''>
                     <LazyLoadImage  src={Award} alt='Awards Programmes' />  
              </div>
          </Col>

         
        </Row>
      </Container>
    </section>
   
    </>
  );
}
