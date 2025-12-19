import React from 'react'
import { Container, Row, Col } from 'reactstrap';
import { Card, CardBody } from "reactstrap";
import honourmg from '../../assets/honour-guest.png';
import regionAward from '../../assets/region-award.jpg';
import { LazyLoadImage } from "react-lazy-load-image-component";
import william from '../../assets/awards/william.jpeg';
import leadership from '../../assets/awards/leadership.jpeg';
import innovation from '../../assets/awards/innovation.jpg';
import promising from '../../assets/awards/promising.jpeg';
import globalAwardImg from '../../assets/awards/global.jpeg';
import pacific from '../../assets/awards/pacific.jpg';

import financialAward from '../../assets/icons/financial-award.webp';
import bestManagedAward from '../../assets/icons/best-managed-award.webp';
import innovationAward from '../../assets/icons/innovation-achievement.webp';
import promisingAwards from '../../assets/icons/young-banker-awards.webp';
import globalAward from '../../assets/icons/global-ceo.webp';
import pacificAward from '../../assets/icons/asia-pacific-award.webp';
import './leadership.css';
export default function Leadership() {
  const leadershipData = [
    {
      imgSrc: william, // replace with dynamic import or path if needed
      iconSrc: financialAward,
      alt: 'Awards Programmes',
      title: 'William “Bill” Seidman Awards for Lifetime Achievement in Leadership in the Financial Services Industry',
      link: '#',
    },
    {
      imgSrc: leadership, // replace with dynamic import or path if needed
      iconSrc: bestManagedAward,
      alt: 'Awards Programmes',
      title: 'Leadership Achievement and Best Managed Bank Awards for Asia Pacific (once every three years)',
      link: '#',
    },
    {
      imgSrc: innovation, // replace with dynamic import or path if needed
      iconSrc: innovationAward,
      alt: 'Awards Programmes',
      title: 'Innovation Leadership Achievement Awards (once every three years)',
      link: '#',
    },
    {
      imgSrc: promising, // replace with dynamic import or path if needed
      iconSrc: promisingAwards,
      alt: 'Awards Programmes',
      title: 'Promising Young Banker Awards (once every three years)',
      link: '#',
    },
    {
      imgSrc: globalAwardImg, // replace with dynamic import or path if needed
      iconSrc: globalAward,
      alt: 'Awards Programmes',
      title: 'Global CEO and Bank of the Year Awards (annually)',
      link: '#',
    },
    {
      imgSrc: pacific, // replace with dynamic import or path if needed
      iconSrc: pacificAward,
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
              <Col sm={12} lg={4} md={6} key={index}>
                <div className='leader-box mb-4'>
                  <div className='leadership-img'>
                    <LazyLoadImage src={item.imgSrc} className='w-100' alt={item.alt} />
                    <div className='award-icon'>
                      <img className="img-fluid" alt={item.alt} src={item.iconSrc} />
                    </div>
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
      <section className='mb-4'>
        <Container className='position-relative'>
          <Row className='justify-content-center align-items-center'>
            <Col xs={12} xl={12} md={12}>
              <div className='regions-section position-relative'>
                <div className='overlay-bg position-absolute top-0 bottom-0 start-0 end-0' />
                <Card className='bg-transparent'>
                  <CardBody style={{ padding: "0px" }}>
                    <Row className=''>
                      <Col xs={12} lg={8} md={8}>

                        <div className='title regions-head mb-lg-2 mb-3 position-relative'>
                          <h2 className=''>The <span> Regions Covered</span></h2>
                        </div>
                        <p className=' '>The programme is intended to be global, and we hold all of the nominees for the awards against global benchmarks and best practices. By building experience and nurturing relationships, we have been gradually extending our main coverage from the Asia Pacific region to globally.</p>
                       
                      </Col>
                      <Col xs={12} lg={4} md={4}>
                        <div className='region-img' >
                          <LazyLoadImage  src={regionAward} className='' alt='Awards Programmes' />
                        </div>
                      </Col>     
                    </Row>
                  </CardBody>
                </Card>
                
              </div>
            </Col>

          </Row>
        </Container>
      </section>

    </React.Fragment>
  )
}
