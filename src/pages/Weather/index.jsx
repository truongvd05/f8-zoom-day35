import React, { useState, useEffect } from "react";

import style from './Weather.module.scss'


function Weather() {
    const [weather] = React.useState([
        {
            city: "Hà Nội",
            temp: 28,
            weather: "Nắng",
            humidity: 65,
        },
        {
            city: "TP.HCM",
            temp: 32,
            weather: "Có mây",
            humidity: 78,
        },
        {
            city: "Đà Nẵng",
            temp: 30,
            weather: "Mưa nhẹ",
            humidity: 82,
        },
    ]);
    const [selected, setselected] = React.useState(weather[0]);
    const handleClick = () => {
        setselected({
            ...selected,
            temp: randomTemp(10, 40),
            humidity: randomHumidity(50, 100),
        });
    };
    const randomTemp = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    };

    const randomHumidity = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    };
    const handleIcon = (weather) => {
        switch (weather) {
            case "Nắng":
                return <i className="fa-regular fa-sun"></i>;
            case "Có mây":
                return <i className="fa-solid fa-cloud"></i>;
            case "Mưa nhẹ":
                return <i className="fa-solid fa-cloud-rain"></i>;
        }
    };
    return (
        <div className={style['wrap-weather']}>
            <div className={style.weather}>
                <div className={style['weather-item']}>
                    <div className={style.selected}>
                        <select
                            className={style['weather-select']}
                            onChange={(e) => {
                                const city = e.target.value;
                                const found = weather.find(
                                    (w) => w.city === city
                                );
                                setselected(found);
                            }}
                        >
                            {weather.map((item, index) => (
                                <option
                                    key={index}
                                    value={item.city}
                                >
                                    {item.city}
                                </option>
                            ))}
                        </select>
                        <button className={style.btn} onClick={handleClick}>
                            Làm mới
                        </button>
                    </div>
                </div>
                {selected && (
                    <div className={style['weather-item']} key={selected.city}>
                            <p>{selected.city}</p>
                            {handleIcon(selected.weather)}
                            <h1>{selected.temp} °C</h1>
                            <p>{selected.weather}</p>
                            <p>humidity: {selected.humidity}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Weather;