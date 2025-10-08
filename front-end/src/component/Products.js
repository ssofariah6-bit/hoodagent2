import React from 'react';
import {Col} from 'react-bootstrap';
import {Card, Container, Row} from 'react-bootstrap';
//import { NumberWithCommas } from '../utils/utils';

const Products = () => (
    <Container className='my-4'>
        <Row className='g-5 justify-content-center'>
            {[
                {nama: 'Nagendra Gajasora', gambar: '/home/produk1.png'},
                {nama: 'Nagendra Gajasora', gambar: '/home/produk2.png'},
                {nama: 'Nagendra Gajasora', gambar: '/home/produk3.png'},
                {nama: 'Nagendra Gajasora', gambar: '/home/produk4.png'}
            ].map((item, index) => (
                <Col key={index} md={3} sm={6}>
                    <Card className='shadow text-center-border-0' style={{backgroundColor: 'black'}}>
                        <Card.Img variant='top' src={item.gambar} />
                        <Card.Body>
                            <Card.Title style={{color:"white"}}>{item.nama}</Card.Title>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    </Container>
)


export default Products;