import React from 'react';
import { Container, Row, Col, Image } from "react-bootstrap";

export default function OurStory() {
    const data = [
    { year: "2015", tittle: "Didirikan sebagai Garage D'blooh.", text: "Hood Agent bermula pada tahun 2015 dengan nama Garage D'blooh, fokus pada fashion bertema Kepolisian Republik Indonesia, mulai dari seragam hingga perlengkapan unit polisi." },
    { year: "2015-2022", tittle: "Aktif melayani.", text:"Selama bertahun-tahun, Hood Agent terus melayani pelanggan dan turut hadir dalam berbagai kegiatan serta acara pelantikan anggota kepolisian." },
    { year: "2023", tittle: "Rebranding menjadi Hood Agent.", text:"Setelah depalan tahun berjalan, Garage D'blooh resmi berubah menjadi Hood Agent, membawa identitas baru dengan visi untuk menghadirkan produk berkualitas dan inovatif." },
    { year: "2023-sekarang", tittle:"Terus berinovasi.", text: "Hood Agent terus mengevaluasi setiap produknya, memastikan kualitas terbaik dan memberikan rasa bangga bagi setiap pelanggan yang mengenakan produknya." },
  ];

  return (
    <>
        <Container
        style={{
            height:'350px',
            textAlign: "center",
            margin: "80px auto",
            position: "relative",
        }}
        >
        <h2 style={{ marginBottom: 60, paddingTop:30 , fontWeight:'bold' }}>Our Journey</h2>

        {/* Garis horizontal */}
        <div
            style={{
            position: "relative",
            height: 4,
            backgroundColor: "#cb3b0f",
            margin: "40px auto",
            width: "95%",
            }}
        >
            {/* Titik-titik dan teks */}
            <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                position: "absolute",
                top: -30,
                width: "100%",
            }}
            >
            {data.map((item, i) => (
                <div key={i} style={{ textAlign: "center", width: "25%" }}>
                <div
                    style={{
                    width: 20,
                    height: 20,
                    backgroundColor: "#cb3b0f",
                    borderRadius: "50%",
                    margin: "0 auto 10px",
                    
                    }}
                ></div>
                <h6 style={{ paddingTop: 15, marginBottom: 5, fontWeight:'bold' }}>{item.year}</h6>
                <p style={{ fontSize: 14, paddingLeft:10, paddingRight:10, fontWeight:'bold'}}>{item.tittle}</p>
                <p style={{fontSize:14, paddingLeft: 15, paddingRight:15, textAlign: 'justify' }}>{item.text}</p>
                </div>
            ))}
            </div>
        </div>
        </Container>

        <Container className='my-5' style={{height:'350px'}}>
            <h2 style={{textAlign:'center', fontWeight:'bold', marginBottom:'25px'}}>Philosophy Logo</h2>
            <Row className="justify-content-center">
                <Col md={3}>
                    <Image src='/filosofi/Romawi.png' alt='filosofi' fluid style={{width:200, height:200}} />
                </Col>

                <Col md={3}>
                    <Image src='/filosofi/Kubah.png' alt='filosofi' fluid style={{width:200, height:200}} />
                </Col>

                <Col md={3}>
                    <Image src='/filosofi/Bintara.png' alt='filosofi' fluid style={{width:200, height:200}} />
                </Col>

                <Col md={3}>
                    <Image src='/filosofi/HA.png' alt='filosofi' fluid style={{width:200, height:200}} />
                </Col>
            </Row>
            <p style={{marginTop:'25px', textAlign:'justify'}}>Logo Hood Agent merupakan perpaduan huruf H dan A dengan simbol Bintara Tinggi, serta sentuhan gaya Romawi/Klasik. Bentuk kubah masjid yang bermakna selalu bertakwa kepada Tuhan yang Maha Esa. Logo ini mencerminkan kekuatan, persatuan dan integritas yang menjadi identitas Hood Agent sejah tahun 2015.</p>
        </Container>

        {/* <h2 style={{textAlign:'center', fontWeight:'bold'}}>Our Member Team</h2>
        <img src='/home/teamHA.jpeg' alt='member team' fluid style={{width:'100%', height:'460px'}} /> */}

        <Container style={{height:'450px'}}>
            <h2 style={{textAlign:'center', fontWeight:'bold', margin:'20px', paddingTop:'25px'}}>Our CEO's Profile</h2>
            <Row className="align-items-center">
                <Col md={4} style={{marginBottom:'20px'}}>
                    <Image src='/home/logo1.png' alt='CEO' style={{weight:'250px', height:'250px'}} />
                </Col>

                <Col md={8} style={{textAlign:'justify'}}>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
                    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    <p>Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.</p>
                </Col>
            </Row>
        </Container>
    </>
  );
}
