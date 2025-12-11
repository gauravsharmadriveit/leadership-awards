import React from 'react';
import { Container, Card, CardImg, CardBody } from 'reactstrap';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import awards from '../../data/EventListData.json';
import './event.css';

const EventsList = () => {
  return (
    <section className='eventlist_bg'>
      <Container>
      <Splide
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
        </Splide>
      </Container>
    </section>
  );
};

export default EventsList;
