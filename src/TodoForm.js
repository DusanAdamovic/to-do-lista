import React, { useState } from 'react';

function TodoForm({ onAddTask }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask(input);
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="submitInput"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add task"
      />
      <button className="submitButton" type="submit">Submit</button>
    </form>
  );
}

export default TodoForm;
