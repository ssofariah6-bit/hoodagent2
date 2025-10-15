import React from 'react';
import { Carousel } from 'react-bootstrap';

function SliderProduk () {
    return(
        <Carousel>
            <Carousel.Item interval={2500} >
                <img className='d-block w-100' style={{height:400}} src='/sliderproduk/brevet.jpg' alt='brevet'></img>
            </Carousel.Item>
            <Carousel.Item interval={2500}>
                <img className='d-block w-100' style={{height:400}} src='/sliderproduk/embroider.jpg' alt='embroider'></img>
            </Carousel.Item>
            <Carousel.Item interval={2500}>
                <img className='d-block w-100' style={{height:400}} src='/sliderproduk/gelang.jpg' alt='gelang'></img>
            </Carousel.Item>
            <Carousel.Item interval={2500}>
                <img className='d-block w-100' style={{height:400}} src='/sliderproduk/pin.jpg' alt='pin'></img>
            </Carousel.Item>
            <Carousel.Item interval={2500}>
                <img className='d-block w-100' style={{height:400}} src='/sliderproduk/tas.jpg' alt='tas'></img>
            </Carousel.Item>
        </Carousel>
    )

}

export default SliderProduk;