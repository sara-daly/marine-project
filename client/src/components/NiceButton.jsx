import React from 'react';
import styled from 'styled-components';

const NiceButton = ({ label = "Login", onClick }) => {
    return (
        <StyledWrapper>
            <button className="button" onClick={onClick}>
                <span className="btn-txt">{label}</span>
            </button>
        </StyledWrapper>
    );
};

const StyledWrapper = styled.div`
  .button {
    height: 50px;
    width: 200px;
    position: relative;
    background: linear-gradient(135deg, #FF7A30 0%, #FF7A30 100%);
    cursor: pointer;
    border: none;
    overflow: hidden;
    border-radius: 30px;
    color: #fff;
    transition: all 0.4s ease-in-out;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  }

  .btn-txt {
    z-index: 1;
    font-weight: 700;
    letter-spacing: 2px;
    position: relative;
  }

  .button::after {
    content: "";
    position: absolute;
    left: -50%;
    top: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.3) 10%, transparent 40%);
    transform: scale(0);
    transition: transform 0.5s ease-in-out;
    border-radius: 50%;
  }

  .button:hover::after {
    transform: scale(1);
  }

  .button:hover {
    transform: scale(1.05);
    box-shadow: 0 6px 25px rgba(0,0,0,0.3);
  }

  .button:active {
    transform: scale(0.97);
  }
`;

export default NiceButton;