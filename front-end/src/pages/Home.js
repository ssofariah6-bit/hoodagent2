import React from 'react';
import Products from '../component/Products';
import Slider from '../component/Slider';
import SliderProduk from '../component/SliderProduk';

export default function Home() {
    return (
        <div className='home'> 
      <Slider/> <hr/>
      {/* <img src="/home/logo1.png" alt="logo" style={{width:"100%", height:"400px"}}></img> <hr/> */}
      <h2 style={{textAlign:'center'}}>Our Best Products</h2>
      <Products/>
      <SliderProduk/><hr/>
      <h2 style={{textAlign:'center', backgroundColor:'black', color:'white'}} className='mb-0 pt-4 fw-bold'>Those Who Already Trust Us</h2>
      <img src='/home/Map Location.gif' alt='peta' class='img-fluid' style={{width:'100%', height: '400px', backgroundColor: 'black'}}></img>
    </div>
    )
}

// function App() {
//   return (
//     <div className='App'>
//       <NavbarComp/>
//       <Slider/> <hr/>
//       {/* <img src="/home/logo1.png" alt="logo" style={{width:"100%", height:"400px"}}></img> <hr/> */}
//       <h2 style={{textAlign:'center'}}>Our Best Products</h2>
//       <Products/>
//       <SliderProduk/><hr/>
//       <h2 style={{textAlign:'center', backgroundColor:'black', color:'white'}} className='mb-0 pt-4 fw-bold'>Those Who Already Trust Us</h2>
//       <img src='/home/Map Location.gif' alt='peta' class='img-fluid' style={{width:'100%', height: '300px', backgroundColor: 'black'}}></img>
//       <Contact/>
//     </div>
//   );
// }

// export default App;
