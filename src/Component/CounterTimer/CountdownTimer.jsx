import React, { useEffect, useState } from 'react';
import { Container ,Row , Col } from 'reactstrap';
import './countertimer.css'; // Import your CSS file for styling
const CountdownTimer = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const countDownDate = new Date(targetDate).getTime();
    const now = new Date().getTime();
    const difference = countDownDate - now;

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const { days, hours, minutes, seconds } = timeLeft;

  const isExpired = days + hours + minutes + seconds <= 0;

  return (
    <Container className='position-relative'>
      <Row>
          <Col sm={12}>
          
          <div className='countertimer-title'>
      <h2>Days left until the submission deadline</h2>
      {isExpired ? (
        <div>Time’s up! The countdown has expired.</div>
      ) : (
        <div className='d-flex justify-content-center gap-lg-3 gap-2 align-items-center'>
          <TimeBox className="text-counter" value={days} label="DAYS" />
          <Separator />
          <TimeBox value={hours} label="HOURS" />
          <Separator />
          <TimeBox value={minutes} label="MINUTES" />
          <Separator />
          <TimeBox value={seconds} label="SECONDS" />
        </div>
      )}
    </div>
          </Col>
      </Row>

    </Container>
  );
};

const TimeBox = ({ value, label }) => (
  <div>
    <span className="text-value">{value}</span>
    <span className="text-label">{label}</span>
  </div>
);

const Separator = () => <span className='separator-line'>|</span>;



export default CountdownTimer;
