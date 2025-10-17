import { BrowserRouter, Route, Switch } from "react-router-dom";
import {NavbarComp, Contact} from './component';
import {Home, OurStory, Catalog, Event} from './pages/Index';
import ProtectedRoute from "./component/ProtectedRoute";
import AdminLoginPage from "./pages/adminLoginPage";
import AdminRegisterPage from "./pages/AdminRegisterPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import EventsManagement from "./pages/admin/EventsManagement";
import ProductsManagement from "./pages/admin/ProductsManagement";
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
            render={() => (
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
          )}
          ></Route>

          <Route path="/admin/dashboard/products" component={ProductsManagement} />
          <Route path="/admin/dashboard/events" component={EventsManagement} />

          </Switch>
        </main>
      </AdminAuthProvider>
      <Contact />
      </BrowserRouter>
    )
}

export default App;
