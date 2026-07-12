import React, { useState } from "react";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import './todo.css';
  import { TodoDateTime } from "./TodoDateTime";
  import { getLocalStorageData, setLocalStorageData } from "./TodoLocalStorage";
  
const TodoApp = () => {
    const [todos, setTodos] = useState(()=>getLocalStorageData());

    const handleAddTodo = (task) => {
        if (task) {
            setTodos([...todos, { task, isChecked: false }]);
        }
    };
    setLocalStorageData(todos);

    const handleRemoveTodoItem = (taskToRemove) => {
        setTodos(todos.filter(todo => todo.task !== taskToRemove));
    };

    const handleToggleCheck = (taskToToggle) => {
        const updatedTodos = todos.map(todo => {
            if (todo.task === taskToToggle) {
                return { ...todo, isChecked: !todo.isChecked };
            }
            return todo;
        });
        setTodos(updatedTodos);
    };

    const handleClearAll = () => {
        setTodos([]); // Clear all todos
    };

    return (
        <div className="todo-app">
            <h1>Todo List</h1>
               <TodoDateTime/>
            <TodoForm onAddTodo={handleAddTodo} />
            <ul className="todo-list">
                {todos.map(({ task, isChecked }, index) => (
                    <TodoList 
                        key={index} 
                        task={task} 
                        isChecked={isChecked}
                        onRemoveTodoitem={handleRemoveTodoItem} 
                        onToggleCheck={handleToggleCheck} 
                    />
                ))}
            </ul>
            {/* Clear All Button */}
            {todos.length > 0 && (
                <button className="clear-all-btn" onClick={handleClearAll}>
                    Clear All
                </button>
            )}
        </div>
    );
};

export default TodoApp;
export const Todo = () => {
    return (
        <div>
            <TodoApp />
        </div>
    );
};
