import React from "react";
import { Container, Row, Col } from 'reactstrap';
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import HomesliderData from "../data/HomesliderData.json";
import CountdownTimer from '../Component/CounterTimer/CountdownTimer'
export default function HomeSlider() {  
  const style={
    banneritem :{
      borderRadius: "0px",
      overflow:"hidden"

    }
  }
  return (
    <div className="home-slider mt-lg-0 mt-0">  
     <Container >
      <Row>
          <Col sm={12} className="p_sm_0">
          <Splide options={{ type: 'loop', perPage: 1, autoplay: true, pagination: false, arrows: true }}>
          {HomesliderData.map((slide, index) => (
     
        <SplideSlide key={index}>    
         <div  style={style.banneritem}>
          <picture className="rounded">             
            <source media="(min-width: 479px)"  srcSet={slide.image} alt="" style={style.banneritem}/>
            <LazyLoadImage  src={slide.imagemobile}  style={style.banneritem}/>                
          </picture>
          </div>
      </SplideSlide>    
    ))}
    </Splide>
          </Col>
      </Row>
     </Container>
      {/* <div className="counter_banner">
          <CountdownTimer targetDate="2025-05-14T08:00:00" />
      </div> */}


    </div>
  );
}
