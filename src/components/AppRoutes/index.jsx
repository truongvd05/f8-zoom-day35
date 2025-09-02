import { HashRouter as Router, Routes, Route, NavLink} from 'react-router';
 
import style from "./AppRoutes.module.scss";
import Home from "../../pages/home";
import Couter from '../../pages/Counter';
import Todo from '../../pages/Todo';
import Profile from '../../pages/Profile';
import Products from '../../pages/Products';
import Comments from '../../pages/Comments';
import Weather from '../../pages/Weather';
import Buttons from '../../pages/Buttons';
 
function AppRoutes() {
 return (
 <Router>
    <nav>
        <ul className={style.list}>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/Counter">Counter</NavLink></li>
            <li><NavLink to="/Todo">Todo</NavLink></li>
            <li><NavLink to="/Profile">Profile</NavLink></li>
            <li><NavLink to="/Products">Products</NavLink></li>
            <li><NavLink to="/Comments">Comments</NavLink></li>
            <li><NavLink to="/Weather">Weather</NavLink></li>
            <li><NavLink to="/Buttons">Buttons</NavLink></li>
        </ul>
    </nav>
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
 </Router>)
}

export default AppRoutes;