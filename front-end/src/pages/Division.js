import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Slider } from '../component';
import { Carousel } from 'react-bootstrap';

export default function Division() {
    return(
        <>
        <Slider />

        <Container className='my-4'>
                <Row className='g-5 justify-content-center'>
                    <h2 style={{textAlign:'center', fontWeight:'bold'}}>RAGASATRIA</h2>
                    {[
                        {nama: 'Nagendra Gajasora', gambar: '/home/produk1.png', harga: 'Rp. 130.000'},
                        {nama: 'Nagendra Gajasora', gambar: '/home/produk2.png', harga: 'Rp. 120.000'},
                        {nama: 'Nagendra Gajasora', gambar: '/home/produk3.png', harga: 'Rp. 145.000'},
                        {nama: 'Nagendra Gajasora', gambar: '/home/produk4.png', harga: 'Rp. 135.000'},
                        {nama: 'Nagendra Gajasora', gambar: '/home/produk4.png', harga: 'Rp. 165.000'}
                    ].map((item, index) => (
                        <Col key={index} md={2} sm={6}>
                            <Card className='shadow text-center-border-0' style={{backgroundColor: 'white'}}>
                                <Card.Img variant='top' src={item.gambar} />
                                <Card.Body>
                                    <Card.Title style={{color:'black', fontSize:16}}>{item.nama}</Card.Title>
                                    <Card.Title style={{color:'black', fontSize:16}}>{item.harga}</Card.Title>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>

            <Container style={{textAlign:'center', fontWeight:'bold', marginBottom:'20px'}}>
                <h2>Testimoni</h2>
                <Carousel fade style={{ width: "80%", margin: "0 auto" }}>
                            <Carousel.Item interval={3000}>
                                <img className='d-block w-100' style={{height: 400}} src='/home/logo1.png' alt='logo'></img>
                            </Carousel.Item>
                            <Carousel.Item interval={3000}>
                                <img className='d-block w-100' style={{height: 400}} src='/home/logo2.png' alt='logo'></img>
                            </Carousel.Item>
                            <Carousel.Item interval={3000}>
                                <img className='d-block w-100' style={{height: 400}} src='/home/logo3.png' alt='logo'></img>
                            </Carousel.Item>
                </Carousel>
            </Container>
        </>
    )
}