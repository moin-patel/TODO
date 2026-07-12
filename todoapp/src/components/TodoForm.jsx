import React, { useState } from "react";
import './todo.css';

export const TodoForm = ({ onAddTodo }) => {
    const [inputValue, setInputValue] = useState("");

    const handleOnChange = (value) => {
        setInputValue(value);
    };

    const handleFormData = (e) => {
        e.preventDefault();
        if (inputValue.trim() !== "") {
            onAddTodo(inputValue.trim());
            setInputValue(""); // Clear input after submission
        }
    };

    return (
        <div>
            <section className="form">
                <form onSubmit={handleFormData}>
                    <div>
                        <input
                            type="text"
                            className="todo-input"
                            autoComplete="off"
                            value={inputValue}
                            onChange={(event) => handleOnChange(event.target.value)}
                            placeholder="Add a new task..."
                        />
                    </div>
                    <div>
                        <button type="submit" className="todo-btn">Add</button>
                    </div>
                </form>
            </section>
        </div>
    );
};
// This component handles the input form for adding new todo items.
// It includes an input field and a button to submit the new task.