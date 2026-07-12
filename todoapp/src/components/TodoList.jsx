import React from 'react';
import './todo.css';
import { MdCheck, MdDeleteForever } from 'react-icons/md';

  export const TodoList = ({ task, isChecked, onRemoveTodoitem, onToggleCheck }) => {
    return (
        <li className='todo-item'>
            <input
                type="checkbox"
                className='todo-checkbox'
                checked={isChecked}
                onChange={() => onToggleCheck(task)}
            />
            <span style={{ color: isChecked ? '#7BD14F' : '#2a2a2a', userSelect: 'none' }}>
                {task}
            </span>
            <button className='check-btn' onClick={() => onToggleCheck(task)} title="Toggle Complete">
                <MdCheck />
            </button>
            <button className='delete-btn' onClick={() => onRemoveTodoitem(task)} title="Delete Task">
                <MdDeleteForever />
            </button>
        </li>
    );
};
