import React from 'react'
import { Container, Row, Col, Card , CardBody } from 'reactstrap';
import { LazyLoadImage } from "react-lazy-load-image-component";
import honourimg from '../../assets/guest.png';
import honourbg from '../../assets/guest-bg.png';
import honourmg from '../../assets/honour-guest.png';
import { User, Mail, Phone} from 'lucide-react';
import './honour.css'
export default function Honour() {
  return (
    <section className='honour-section mb-4'>
            <Container>
                <Row className='justify-content-center align-items-center'>
                 <Col xs={12} lg={12} md={6}>
                   <Card>
                        <CardBody style={{padding:"0px"}}>
                          <Row className='justify-content-center'>
                                  <Col xs={12} lg={7} md={6}>
                              
                              <div className='pe-4'>
                                <div className='title mb-lg-2 mb-3 text-left position-relative'>
                            <h3>Guests Of Honour At <span> Previous Ceremonies</span></h3>
                      </div>
                              <div className='content'>
                                  <p>The awards are always presented by noted leaders, either from prominent local officials or from inspirational figures from the financial services industry, all befitting the dignity of the award itself. Past guests of honour include Mr Al Gore,former vice president of the United States of America and Nobel Laureate, Senator Paul Sarbanes, author of the Sarbanes-Oxley Act and former chairman, U.S. Senate Committee on Banking, Housing, and Urban Affairs, United States, Mr Kaspar Villiger, former President and former Finance Minister of Switzerland, current chairman of UBS, Switzerland, Sir Brian Pitman, former Chairman, Lloyds TSB, United Kingdom, Mr Frederick Ma, Secretary for Financial Services and the Treasury, Hong Kong, SAR, Mr Thanong Bidaya, Minister of Finance, Thailand, Dr Doediono, Coordinating Minister for Economic Affairs, Indonesia.</p>
                                  
                                  <div className='honour-contact p-3'>
                                      <div className='d-flex flex-wrap gap-2'>
                                        <p className='d-flex gap-2 align-items-center me-4 mb-0'><span className='icon-bg'><User className='cont-icon'/></span> <span>Foo Boon Ping</span></p>
                                        <p className='d-flex gap-2 align-items-center me-4 mb-0'><span className='icon-bg'><Mail className='cont-icon'/></span> <a href="mailto:bpfoo@tab.global">bpfoo@tab.global</a></p>
                                        <p className='d-flex gap-2 align-items-center me-4 mb-0'><span className='icon-bg'><Phone className='cont-icon'/></span><strong><a href="tel:(65) 6236 6526">(65) 6236 6526</a></strong></p>
                                      </div>
                                  </div>
                              
                              </div>
                              </div>
                          </Col>
                            <Col xs={12} lg={5} md={6}>
                              <div className="honour-image w-100 position-relative overflow-hidden">
  {/* Cotton Candy Sky Gradient - Opposite Direction */}
  <div
    className="position-absolute top-0 bottom-0 start-0 end-0 z-0 "
                                    
  />
  <div className='position-relative'>
                                  <LazyLoadImage  src={honourmg} className='rounded' alt='Awards Programmes' />  
                              </div>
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
