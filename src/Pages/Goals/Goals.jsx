import React from 'react'
import { useState } from 'react';
import { Container, Row, Col  } from 'reactstrap';
import { LazyLoadImage } from "react-lazy-load-image-component";
import  leadership  from '../../assets/icons/leadership.svg';
import  skill  from '../../assets/icons/skill.svg';
import  ai  from '../../assets/icons/ai.svg';
import './goals .css';
export default function Goals() {
  const [activeIndex, setActiveIndex] = useState(0);
  const goals = [
    {
      img: leadership,
      text: 'To underscore the role of strong and sustainable leadership of the complex organisations that constitute the financial services industry',
    },
    {
      img: skill,
      text: 'To generate an important platform for dialogue on the values of true leadership, governance, values, skills, vision and the sustainability of the enterprise',
    },
    {
      img: ai,
      text: 'To provide benchmarks of exemplary leadership for future generations of potential leaders so that the industry as a whole can develop in a sustainable manner',
    },
  ];
  return (
    <section className='goals_section min-h-screen w-full relative'>
      <div className="goals-inner absolute inset-0 z-0"
    style={{
      background: "radial-gradient(125% 125% at 50% 90%, rgb(255 255 255 / 0%) 40%, rgb(3 62 147) 100%)",
    }} >
        <Container>
            <Row>
                   <Col xs={12} xl={12} md={12}>
                        <div className='title mb-lg-5 mb-3 text-center position-relative'>
                                <h2>The Goals of <span>this Programme</span></h2>
                                <p>These awards are designed with the following goals</p>
                        </div>
                    </Col> 
                    {goals.map((goal, index) => (
                    <Col sm={12} lg={4} md={6} key={index}>
                      <div className={activeIndex === index ? "goal-items active" : "goal-items"} onMouseEnter={() => setActiveIndex(index)}>
                        <div className='gloal-border'>
                        <span className="count">{(index + 1).toString().padStart(2, '0')}</span>
                        <div className='goal-icon'>
                          <LazyLoadImage
                            src={goal.img}
                            className='img-fluid'
                            alt='Awards Programmes'
                          />
                           
                        </div>
                        <div className='goal-content'>
                          <p>{goal.text}</p>
                        </div>
                        </div>
                      </div>
                    </Col>
              ))}
            </Row>
        </Container>
        </div>
    </section>
    // <section className='goals_section'>
    //   <div className="overlay"></div>
    //     <Container>
    //         <Row>
    //                <Col xs={12} xl={12} md={12}>
    //                     <div className='title mb-lg-5 mb-3 text-center position-relative'>
    //                             <h2>The Goals of <span>this Programme</span></h2>
    //                             <p>These awards are designed with the following goals</p>
    //                     </div>
    //                 </Col> 
    //                 {goals.map((goal, index) => (
    //                 <Col sm={12} lg={4} md={6} key={index}>
    //                   <div className='goal-items'>
    //                     <div className='gloal-border'>
    //                     <span className="count">{(index + 1).toString().padStart(2, '0')}</span>
    //                     <div className='goal-icon'>
    //                       <LazyLoadImage
    //                         src={goal.img}
    //                         className='img-fluid'
    //                         alt='Awards Programmes'
    //                       />
                           
    //                     </div>
    //                     <div className='goal-content'>
    //                       <p>{goal.text}</p>
    //                     </div>
    //                     </div>
    //                   </div>
    //                 </Col>
    //           ))}
    //         </Row>
    //     </Container>
    // </section>
  )
}
