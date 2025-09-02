import React, { useState, useEffect } from "react";

import style from './Profile.module.scss'
function Profile() {
        const [user, setUser] = useState(null);
        useEffect(() => {
            fetch("https://jsonplaceholder.typicode.com/users/1")
                .then((res) => res.json())
                .then((data) => {
                    setUser(data);
                }); 
        }, []);
        return (
            <div>
                {user ? (
                    <div className={style.profile}>
                        <h2>{user.name}</h2>
                        <p>Email: {user.email}</p>
                        <p>Điện thoại: {user.phone}</p>
                        <p>Website: {user.website}</p>
                        <p>Thành phố: {user.address.city}</p>
                        <p>Công ty: {user.company.name}</p>
                    </div>
                ) : (
                    <div className={style.container}>
                        <span style={{ "--delay": "0s" }}>L</span>
                        <span style={{ "--delay": "0.2s" }}>O</span>
                        <span style={{ "--delay": "0.4s" }}>A</span>
                        <span style={{ "--delay": "0.6s" }}>D</span>
                        <span style={{ "--delay": "0.8s" }}>E</span>
                        <span style={{ "--delay": "1s" }}>R</span>
                    </div>
                )}
            </div>
        );
}

export default Profile;