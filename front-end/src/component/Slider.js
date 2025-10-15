import React from 'react';
import { Carousel } from 'react-bootstrap';

function Slider(){
    return (
        <Carousel fade>
            <Carousel.Item interval={3000}>
                <img className='d-block w-100' style={{height: 550}} src='/home/logo1.png' alt='logo'></img>
            </Carousel.Item>
            <Carousel.Item interval={3000}>
                <img className='d-block w-100' style={{height: 550}} src='/home/logo2.png' alt='logo'></img>
            </Carousel.Item>
            <Carousel.Item interval={3000}>
                <img className='d-block w-100' style={{height: 550}} src='/home/logo3.png' alt='logo'></img>
            </Carousel.Item>
        </Carousel>
    )
}

export default Slider;