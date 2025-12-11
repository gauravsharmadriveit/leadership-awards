import React from 'react'
import { Container, Row, Col, Card , CardBody } from 'reactstrap';
import { LazyLoadImage } from "react-lazy-load-image-component";
import honourimg from '../../assets/guest.png';
import './honour.css'
export default function Honour() {
  return (
    <section className='honour-section'>
            <Container>
                <Row className='justify-content-center align-items-center'>
                 <Col xs={12} lg={10} md={6}>
                   <Card>
                        <CardBody>
                          <Row className='justify-content-center'>
                                  <Col xs={12} lg={8} md={6}>
                              
                              <div className='title mb-lg-2 mb-3 text-left position-relative'>
                            <h3>Guests of Honour at<span> previous ceremonies</span></h3>
                      </div>
                              <div className='content'>
                                  <p>The awards are always presented by noted leaders, either from prominent local officials or from inspirational figures from the financial services industry, all befitting the dignity of the award itself. Past guests of honour include Mr Al Gore,former vice president of the United States of America and Nobel Laureate, Senator Paul Sarbanes, author of the Sarbanes-Oxley Act and former chairman, U.S. Senate Committee on Banking, Housing, and Urban Affairs, United States, Mr Kaspar Villiger, former President and former Finance Minister of Switzerland, current chairman of UBS, Switzerland, Sir Brian Pitman, former Chairman, Lloyds TSB, United Kingdom, Mr Frederick Ma, Secretary for Financial Services and the Treasury, Hong Kong, SAR, Mr Thanong Bidaya, Minister of Finance, Thailand, Dr Doediono, Coordinating Minister for Economic Affairs, Indonesia.</p>
                                
                                  {/* <p className='mb-0'>For more information on the awards programme, please contact:</p>
                                  <p className='mb-0'>  <b>Foo Boon Ping</b></p>
                                  <p className='mb-0'><a href="mailto:bpfoo@tab.global">bpfoo@tab.global</a></p>
                                <p className='mb-0'> <strong><a href="tel:(65) 6236 6526">(65) 6236 6526</a></strong></p> */}
                              </div>
                          </Col>
                            <Col xs={12} lg={4} md={6}>
                              <div className='honour-image'>
                                  <LazyLoadImage  src={honourimg} className='rounded' alt='Awards Programmes' />  
                              </div>
                            </Col>
                          </Row>
                        </CardBody>
                     </Card>
                  
                  </Col>
                </Row>
            </Container>
    </section>
  )
}
