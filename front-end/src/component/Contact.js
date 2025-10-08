import { Container, Row, Col } from 'react-bootstrap';

function Contact() {
    return (
        <footer className='bg-dark text-light py-5 mt-5'>
        <Container>
        <Row>
            <Col md={3} className='mb-3'>
                <img src='/home/logoHoodAgent.png' alt='logo' style={{width:'50px', height:'50px'}}></img>
            </Col>
            <Col md={3} className='mb-3'>
                <h5 className='fw-bold'>Visit Us</h5>
                <p>WhatssApp</p>
                <p>Instagram</p>
                <p>Tiktok</p>
                <p>Shopee</p>
                <p>Tokopedia</p>
            </Col>

            <Col md={3} className='mb-3'>
                <h5 className='fw-bold'>Metode Pembayaran</h5>
                <p>QRIS</p>
                <p>BCA</p>
                <p>BRI</p>
                <p>Mandiri</p><hr/>
                <h5 className='fw-bold'>Metode Pengiriman</h5>
                <p>JNE Express</p>
                <p>JNT Express</p>
            </Col>

            <Col md={3} className='mb-3'>
                <h5 className='fw-bold'>Address</h5>
                <p>Jl. Pasundan No.4, Kota Kulon, Kec. Garut Kota, Kabupaten Garut, Jawa Barat 44112</p>
                <h5 className='fw-bold'>Layanan Customer Service</h5>
                <p>+62 853-5254-6060</p>
            </Col>

        </Row>
        </Container>
        </footer>
    )
}

export default Contact;