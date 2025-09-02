import React from "react";

import style from "./Counter.module.scss";
function Counter() {
                const [value, setValue] = React.useState(0);
                return (
                    <div className={style.container}>
                    <h1>conter</h1>
                        <div
                            className={style.value}
                            style={{
                                color:
                                    value > 0
                                        ? "green"
                                        : value < 0
                                        ? "red"
                                        : "gray",
                            }}
                        >
                            {value}
                        </div>
                        <div>
                            {value > 0
                                ? "dương"
                                : value < 0
                                ? "âm"
                                : "bằng không"}
                        </div>
                        <div className={style.list}>
                            <button onClick={() => setValue(value + 1)}>
                                InCrease
                            </button>
                            <button onClick={() => setValue(value - 1)}>
                                reduce
                            </button>
                            <button onClick={() => setValue(0)}>reset</button>
                        </div>
                    </div>
                );
            }
export default Counter;