import React from 'react'
import { Container, Row, Col  } from 'reactstrap';
import { LazyLoadImage } from "react-lazy-load-image-component";
import  william  from '../../assets/awards/william.jpeg';
import  leadership  from '../../assets/awards/leadership.jpeg';
import  innovation  from '../../assets/awards/innovation.jpg';
import  promising  from '../../assets/awards/promising.jpeg';
import  global  from '../../assets/awards/global.jpeg';
import  pacific  from '../../assets/awards/pacific.jpg';
import './leadership.css'
export default function Leadership() {
  const leadershipData = [
  {
    imgSrc: william, // replace with dynamic import or path if needed
    alt: 'Awards Programmes',
    title: 'William “Bill” Seidman Awards for Lifetime Achievement in Leadership in the Financial Services Industry',
    link: '#',
  },
  {
    imgSrc: leadership, // replace with dynamic import or path if needed
    alt: 'Awards Programmes',
    title: 'Leadership Achievement and Best Managed Bank Awards for Asia Pacific (once every three years)',
    link: '#',
  },
 
  {
    imgSrc: innovation, // replace with dynamic import or path if needed
    alt: 'Awards Programmes',
    title: 'Innovation Leadership Achievement Awards (once every three years)',
    link: '#',
  },
   {
    imgSrc: promising, // replace with dynamic import or path if needed
    alt: 'Awards Programmes',
    title: 'Promising Young Banker Awards (once every three years)',
    link: '#',
  },
  {
    imgSrc: global, // replace with dynamic import or path if needed
    alt: 'Awards Programmes',
    title: 'Global CEO and Bank of the Year Awards (annually)',
    link: '#',
  },
  {
    imgSrc: pacific, // replace with dynamic import or path if needed
    alt: 'Awards Programmes',
    title: 'CEO and Bank of the Year in Asia Pacific Awards (annually)',
    link: '#',
  },
  
  
  // Add more objects as needed
];
  return (
    <React.Fragment>
<section className='leadership-section'>
        <Container>
            <Row className='justify-content-center align-items-center'>
                 <Col xs={12} xl={12} md={12}>
                    <div className='title mb-lg-5 mb-3 text-center position-relative'>
                            <h2>The leadership<span> awards include</span></h2>
                      </div>
                </Col> 
                
              {leadershipData.map((item, index) => (
              <Col xs={12} xl={3} md={12} key={index}>
                <div className='leader-box mb-4'>
                  <div className='leadership-img'>
                    <LazyLoadImage src={item.imgSrc} className='w-100' alt={item.alt} />
                  </div>
                  <div className='leadership-content'>
                    <p>
                      <a href={item.link}>{item.title}</a>
                    </p>
                  </div>
                </div>
              </Col>
            ))}

                
            </Row>
        </Container>
    </section>
    <section className='regions-section'>
        <Container>
            <Row className='justify-content-center align-items-center'>
                 <Col xs={12} xl={12} md={12}>
                      <div className='title mb-lg-2 mb-3 text-center position-relative'>
                            <h2 className='text-white'>The <span> Regions Covered</span></h2>
                      </div>
                      <p className='text-white'>The programme is intended to be global, and we hold all of the nominees for the awards against global benchmarks and best practices. By building experience and nurturing relationships, we have been gradually extending our main coverage from the Asia Pacific region to globally.</p>
                </Col>                
            </Row>
        </Container>
    </section>

    </React.Fragment>
  )
}
