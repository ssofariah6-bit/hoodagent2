import { Container, Row, Col } from 'react-bootstrap';
import { FaWhatsapp, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { SiShopee } from "react-icons/si";


function Contact() {
    return (
        <footer className='bg-dark text-light py-4 mt-0 pb-2'>
        <Container>
        <Row>
            <Col md={3} className='mb-3'>
                <img src='/home/logoHoodAgent.png' alt='logo' style={{width:'50px', height:'50px'}}></img>
            </Col>
            <Col md={3} className='mb-3'>
                <h5 className='fw-bold'>Visit Us</h5>
                <div style={{ display: 'flex', gap: '10px', fontSize: '20px' }}>
                    <a href="http://wa.me/message/IONCXXUB3M4DF1" target="_blank" rel="noopener noreferrer"><FaWhatsapp color="white" /></a>
                    <a href="https://www.instagram.com/hoodagent_bhapri/" target="_blank" rel="noopener noreferrer"><FaInstagram color="white" /></a>
                    <a href="https://www.tiktok.com/@hoodagent_" target="_blank" rel="noopener noreferrer"><FaTiktok color="white" /></a>
                    <a href="https://www.youtube.com/@hoodagent/featured" target="_blank" rel="noopener noreferrer"><FaYoutube color="white" /></a>
                    <a href="https://shopee.co.id/hoodagent_?page=0&shopCollection=243696439" target="_blank" rel="noopener noreferrer"><SiShopee color="white" /></a>
                </div>
            </Col>

            <Col md={3} className='mb-3'>
                <h5 className='fw-bold'>Payments</h5>
                <p style={{marginBottom:'0px'}}>QRIS</p>
                <p style={{marginBottom:'0px'}}>BCA</p>
                <p style={{marginBottom:'0px'}}>BRI</p>
                <p style={{marginBottom:'0px'}}>Mandiri</p><hr/>
                <h5 className='fw-bold'>Delivery</h5>
                <p style={{marginBottom:'0px'}}>JNE Express</p>
                <p style={{marginBottom:'0px'}}>JNT Express</p>
            </Col>

            <Col md={3} className='mb-3'>
                <h5 className='fw-bold'>Address</h5>
                <p>Jl. Pasundan No.4, Kota Kulon, Kec. Garut Kota, Kabupaten Garut, Jawa Barat 44112</p>
                <h5 className='fw-bold'>Customer Service</h5>
                <p>+62 853-5254-6060</p>
            </Col>

        </Row>
        <hr className='border-light' />
        <p className='text-center mt-1 pb-0' style={{fontSize:'12px'}}>
            &copy;Hood Agent. All rights reserved
        </p>
        </Container>
        </footer>
    )
}

export default Contact;