import React from 'react';
import { Container, Row, Col, Card, CardBody, CardImg} from 'reactstrap';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import awards from '../../data/EventListData.json';
import './event.css';

const EventsList = () => {
  return (
    <section className='eventlist_bg'>
      <Container>
      {/* <Splide
  options={{
    gap: '1rem',
    perPage: 3,         // default on large screens
    arrows: false,
    pagination: false,
    breakpoints: {
      1200: {
        perPage: 2,     // medium screens
      },
      768: {
        perPage: 1,     // small screens
      },
    },
  }}
>
          {awards.map((awardItem) => (
            <SplideSlide key={awardItem.id}>
              <Card>
                <CardImg src={awardItem.image} alt={awardItem.title} />
                <CardBody>
                  <h4>{awardItem.title}</h4>
                  <ul>
                    {awardItem.links.map((link, index) => (
                      <li key={index}>
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            </SplideSlide>
          ))}
        </Splide> */}
        <Row>
          {awards.map((awardsItem) => (<Col key={awardsItem} lg={3} md={6} sm={12} xs={12}>
            <div className='event-card mb-4'>
              <div className='event-img'>
                <LazyLoadImage  src={awardsItem.image} className='' alt='Awards Programmes' />
              </div>
              <div className='event-content'>
                <h2 className='event-title'>{awardsItem.title}</h2>
               <div className='event-links' >
                {awardsItem.links.map((link, index) => (
                <p key={index} className='position-relative'><a href={link.url}>{link.label}</a></p>
               ))}
              </div>
              </div>
            </div>
          </Col>))}
        </Row>
      </Container>
    </section>
  );
};

export default EventsList;
