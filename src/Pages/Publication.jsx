import React from 'react'
import {Card, CardBody } from'reactstrap';
import { FaAnglesRight } from "react-icons/fa6";
import OwlCarousel from 'react-owl-carousel';
import { LazyLoadImage } from "react-lazy-load-image-component";

export default function Publication() {
    const options = {
        loop: true,
        margin: 10,
        nav: false,
        dots: false,    
        autoplay: true,   
        autoplayHoverPause: true,
        responsive: {
          0: { items: 1 },
          600: { items: 1 },
          1000: { items: 1 },
        },
      };
  return (
   <React.Fragment>
        <Card className='publication_slider'>
            <CardBody>              
                <div className='attend_events'>
                <div className='event_title mb-3 d-flex justify-content-between align-items-center position-relative'>
                    <h2 className='mb-0'>Publication</h2>
                         
                    </div>
                    <div className='publication_slider'>
                       <OwlCarousel className="owl-theme mt-lg-3 mt-0" {...options}>
                            <div className="item slider_item">
                                <LazyLoadImage  src="https://www.theasianbanker.com/public/images/publication/ABJ-200-cover.jpg"  style={{ borderRadius: "0px" }}/>   
                            </div>
                        </OwlCarousel>
                        <a href="https://www.theasianbanker.com/tab-finance-events" target="_blank" rel="noopener noreferrer" className='d-block mt-3 view_all'>View All <FaAnglesRight/></a>
                    </div>
                    </div>
            </CardBody>
        </Card>
   </React.Fragment>
  )
}
