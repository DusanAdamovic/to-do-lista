import React from 'react';

function TodoList({ tasks, onTaskCheck }) {
  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>
          <input
            type="checkbox"
            onChange={() => onTaskCheck(task.id)}
          />
          {task.text}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
