import React, { useState, useEffect } from "react";

import style from './Comments.module.scss';

const time = [
    "1 ngày trước",
    "2 giờ trước",
    "10 phút trước",
    "5 giờ trước",
    "2ngày trước",
];
function Comments() {
    const [comment, setComment] = useState(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [body, setBody] = useState("");
    useEffect(() => {
        fetch(
            "https://jsonplaceholder.typicode.com/comments?postId=1"
        )
            .then((res) => res.json())
            .then((data) => {
                const addTime = data.map((item) => ({
                    ...item,
                    time: time[
                        Math.floor(Math.random() * time.length)
                    ],
                }));
                setComment(addTime);
            });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setName("");
        setEmail("");
        setBody("");
        const data = {
            postId: 1,
            id: comment.length + 1,
            name: name,
            email: email,
            body: body,
        };
        setComment([data, ...comment]);
    };

    return (
        <>
            <div className={style['wrap-comment']}>
                <form onSubmit={handleSubmit}>
                    <div>
                        <p>tên</p>
                        <input
                            value={name}
                            type="text"
                            placeholder="Nhập tên của bạn"
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                        />
                    </div>
                    <div>
                        <p>tên</p>
                        <input
                            value={email}
                            type="text"
                            placeholder="Nhập email của bạn"
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />
                    </div>
                    <div>
                        <p>Nội dung:</p>
                        <input
                            value={body}
                            type="text"
                            placeholder="Nhập bình luận của bạn"
                            onChange={(e) =>
                                setBody(e.target.value)
                            }
                        />
                    </div>
                    <button type="submit">Gửi bình luận</button>
                </form>
                {comment ? (
                    comment.map((item, index) => (
                        <div className={style.item} key={index}>
                            <div className={style['comment-item']}>
                                <img
                                    src={`https://ui-avatars.com/api/?name=truong&background=random`}
                                    alt=""
                                />
                                <div className={style['comment-name']}>
                                    <p>{item.name}</p>
                                    <p>{item.time}</p>
                                </div>
                            </div>
                            <div className={style.info}>
                                <p>{item.email}</p>
                                <p>{item.body}</p>
                            </div>
                        </div>
                    ))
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
        </>
    );
}

export default Comments;