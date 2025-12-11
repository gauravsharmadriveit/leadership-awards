import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { Container, Row, Col } from "reactstrap";

export default function Counter() {
  const counters = [
    { value: 32, label: "EDITIONS" },
    { value: 3500, label: "MEETING CONCLUDED" },
    { value: 350, label: "SPONSORS" },
    { value: 550, label: "MANAGEMENT" }, // Changed from "SPEAKERS" to "MANAGEMENT"
  ];

  
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <React.Fragment>
      <section className="py-3 counter_section" ref={ref}>
        <Container>
          <Row className="justify-content-center align-items-center text-center">
            {counters.map((counter, index) => (
              <Col lg={3} xl={3} xs={6}  key={index}>
                <div className="counter_title text-center">
                  <h2 className="mb-0 font-bold text-white">
                    {inView ? <CountUp end={counter.value} duration={2} /> : 0} <span>+</span>
                  </h2>
                  <h6 className="font-semibold mt-2 mb-2 uppercase position-relative ot-counter text-white">
                    {counter.label}
                  </h6>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </React.Fragment>
  );
}
