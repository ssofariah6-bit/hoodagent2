// import Products from './component/Products';
// import Contact from './component/Contact';
// import Slider from './component/Slider';
// import SliderProduk from './component/SliderProduk';
//import React from 'react';
import { BrowserRouter, Route, Switch } from "react-router-dom";
import {NavbarComp, Contact} from './component';
import {Home, OurStory, Catalog, Event} from './pages/Index';
import ProtectedRoute from "./component/ProtectedRoute";
import AdminLoginPage from "./pages/adminLoginPage";
import AdminRegisterPage from "./pages/AdminRegisterPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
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

            <Route path='/admin/login' component={AdminLoginPage} />
            <Route path='/admin/register' component={AdminRegisterPage} />

            <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          ></Route>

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
