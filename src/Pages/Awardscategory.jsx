import React from 'react'
import {Container, Row, Col , Card, CardImg , CardBody  } from'reactstrap';
import Achievement from '../assets/leadership-achievement.webp'
export default function Awardscategory() {
  return (
   <React.Fragment>
      <section className='py-5 bgcolorsection'>
          <Container>
            <Row>
              <Col xs="12" sm="12" md="6" lg="3" xl="3">
                <Card className='border-1 rounded-0'>
                  <CardImg top width="100%" src={Achievement} className='rounded-0' alt="Card image cap" />
                  <CardBody>
                    <h5 className="card-title"><a href="#">Leadership Achievement Awards</a></h5>
                     <ul className='m-0 p-0 ListGroup'>
                       <li className='list-group-item'><a href="#">The William “Bill” Seidman Lifetime Achievement in Leadership</a></li>
                       <li className='list-group-item'><a href="#">The Asian Banker Leadership Achievement Awards for the Asia Pacific region</a></li>
                       <li className='list-group-item'><a href="#">The Best Managed Bank Awards</a></li>
                       <li className='list-group-item'><a href="#">The Promising Young Bankers Awards</a></li>
                     </ul>
                  </CardBody>
                </Card>
              </Col>
            </Row>
          </Container>
        </section>
   </React.Fragment>
  )
}
