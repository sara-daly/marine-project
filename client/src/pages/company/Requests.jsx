import React from 'react';
import styled from 'styled-components';
import { Container, Alert } from 'react-bootstrap';

const WaveBackground = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #E9E3DF;
  overflow: hidden;
  z-index: -1;

  .wave {
    position: absolute;
    width: 200%;
    height: 100%;
    background: radial-gradient(circle at 50% 50%, #E9E3DF 20%, #465C88 80%);
    animation: moveWave 8s linear infinite;
    opacity: 0.6;
  }

  .wave:nth-child(2) {
    animation-delay: -4s;
    opacity: 0.4;
  }

  @keyframes moveWave {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
`;

const Requests = () => {
  return (
    <>
      <WaveBackground>
        <div className="wave"></div>
        <div className="wave"></div>
      </WaveBackground>
      <Container className="my-5">
        <h1 className="text-center mb-5">My Requests</h1>
        <Alert variant="info" className="text-center">
          Feature coming soon...
        </Alert>
      </Container>
    </>
  );
};

export default Requests;