import { NavLink } from 'react-router'

import style from "./Navigation.module.scss"

const NavItem = [
    {
        to: "/",
        title: "Home"
    },
        {
        to: "/Counter",
        title: "Counter"
    },
        {
        to: "/Todo",
        title: "Todo"
    },
        {
        to: "/Profile",
        title: "Profile"
    },
        {
        to: "/Products",
        title: "Products"
    },
        {
        to: "/Comments",
        title: "Comments"
    },
        {
        to: "/Weather",
        title: "Weather"
    },
        {
        to: "/Buttons",
        title: "Buttons"
    },
]
function Navigation() {
 return  <nav>
        <ul className={style.list}>
            {NavItem.map((item, index) => 
                <li key={index}>
                    <NavLink className={({isActive}) => isActive ? style.active : ""} to={item.to}>{item.title}</NavLink>
                </li>
            )}
        </ul>
    </nav>
}

export default Navigation;
