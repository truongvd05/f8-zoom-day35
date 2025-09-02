import style from './Todo.module.scss';
import React from "react";

let uniqId = 0;

function Todo() {
    const [inputValue, setInputValue] = React.useState("");
    const [todos, setTodos] = React.useState([]);
    const handleInputChange = (e) => {
        setInputValue(e.target.value); // Lấy giá trị từ input
    };
    const handleSubmit = (e) => {
        e.preventDefault(); // Ngăn trang reload khi submit form
        if (inputValue.trim()) {
            setTodos([
                ...todos,
                {
                    id: ++uniqId,
                    text: inputValue,
                    completed: false,
                },
            ]);
            setInputValue(""); // Reset input sau khi thêm
        }
    };
    const handleDelete = (id) => {
        const newTodos = todos.filter((todo) => todo.id !== id);
        setTodos(newTodos);
    };
    const handleCheck = (id) => {
        setTodos((item) =>
            item.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };
    const Taskcompleted = todos.filter((item) => {
        if (item.completed === true) {
            return item;
        }
    });

    return (
        <div className={style.container}>
            <div className={style.list}>
                <form onSubmit={handleSubmit}>
                    <input
                        value={inputValue}
                        onChange={handleInputChange}
                        placeholder="Nhập task mới..."
                    />
                    <button type="submit">Thêm</button>
                </form>
                <ul>
                    {todos.length > 0 ? (
                        todos.map((todo) => (
                            <li
                                className={
                                    todo.completed ? (style.complete) : null
                                }
                                key={todo.id}
                            >
                                <input
                                    type="checkbox"
                                    name=""
                                    id=""
                                    onClick={() => handleCheck(todo.id)}
                                />
    
                                {todo.text}
                                <i
                                    onClick={() =>
                                        handleDelete(todo.id)
                                    }
                                    className={`fa-solid fa-xmark ${style.icon}`}
                                ></i>
                            </li>
                        ))
                    ) : (
                        <li>
                            Chưa có task nào. Hãy thêm task đầu tiên!
                        </li>
                    )}
                </ul>
                <div className={style.total}>
                    <p>Tổng: {todos.length}</p>
                    <p>Hoàn thành: {Taskcompleted.length}</p>
                    <p>Còn lại {todos.length - Taskcompleted.length}</p>
                </div>
            </div>
        </div>
    );
}

export default Todo;