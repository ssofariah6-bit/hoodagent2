// import Products from './component/Products';
// import Contact from './component/Contact';
// import Slider from './component/Slider';
// import SliderProduk from './component/SliderProduk';
//import React from 'react';
import { BrowserRouter, Route, Switch } from "react-router-dom";
import {NavbarComp, Contact} from './component';
import {Catalog, Home} from './pages/Index';
import {OurStory, Event, Division} from './pages/Index';
import AdminLoginPage from "./pagesAdmin/adminLoginPage";
import { AdminAuthProvider } from "./context/AdminAuthContext";


function App() {
    return (
      <BrowserRouter>
      <NavbarComp />
      <AdminAuthProvider>
        <main>
          <Switch>
            <Route exact path='/' component={Home} />
            <Route exact path='/OurStory' component={OurStory} />
            <Route exaxt path='/Catalog' component={Catalog} />
            <Route exact path='/Event' component={Event} />
            <Route exact path='/Division' component={Division} />

            <Route path='/admin/login' component={AdminLoginPage} />
          </Switch>
        </main>
      </AdminAuthProvider>
      <Contact />
      </BrowserRouter>
    )
}

export default App;
// function App() {
//   return (
//     <BrowserRouter>
//       <NavbarComp />
//     <main>
//       <Switch>
//         <Route exact path='/' component={Home} />
//         <Route exact path='/Login' component={Login} />
//         <Route exact path='/OurStory' component={OurStory} />
//         <Route exact path='/Event' component={Event} />
//         <Route exact path='/Division' component={Division} />
//       </Switch>
//     </main>
//     <Contact />
//     </BrowserRouter>
//    );
// }

// export default App;
