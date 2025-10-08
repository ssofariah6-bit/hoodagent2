import React from 'react';
import NavbarComp from './component/NavbarCom';
import Products from './component/Products';
import Contact from './component/Contact';
import Slider from './component/Slider';
import SliderProduk from './component/SliderProduk';

function App() {
  return (
    <div className='App'>
      <NavbarComp/>
      <Slider/> <hr/>
      {/* <img src="/home/logo1.png" alt="logo" style={{width:"100%", height:"400px"}}></img> <hr/> */}
      <h2 style={{textAlign:'center'}}>Our Best Products</h2>
      <Products/>
      <SliderProduk/><hr/>
      <h2 style={{textAlign:'center'}}>Those Who Already Trust Us</h2>
      <img src='/home/Map Location.gif' alt='peta' class='img-fluid' style={{width:'100%', height: '300px', backgroundColor: 'black'}}></img><hr/>
      <Contact/>
    </div>
  );
}

export default App;
