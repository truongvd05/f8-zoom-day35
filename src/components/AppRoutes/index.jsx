import { BrowserRouter as Router, HashRouter, Routes, Route  } from 'react-router'
 
import Home from "../../pages/home";
import Couter from '../../pages/Counter';
import Todo from '../../pages/Todo';
import Profile from '../../pages/Profile';
import Products from '../../pages/Products';
import Comments from '../../pages/Comments';
import Weather from '../../pages/Weather';
import Buttons from '../../pages/Buttons';
import Navigation from '../../layouts/Navigation';
 
function AppRoutes() {
 return (
 <HashRouter>
    <Navigation/>
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Counter" element={<Couter/>}/>
        <Route path="/Todo" element={<Todo/>}/>
        <Route path="/Profile" element={<Profile/>}/>
        <Route path="/Products" element={<Products/>}/>
        <Route path="/Comments" element={<Comments/>}/>
        <Route path="/Weather" element={<Weather/>}/>
        <Route path="/Buttons" element={<Buttons/>}/>
    </Routes>
 </HashRouter>)
}

export default AppRoutes;