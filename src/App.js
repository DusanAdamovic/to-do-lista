import React, { useState } from 'react';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import FilterButtons from './FilterButtons';

function App() {
  const [tasks, setTasks] = useState([]);
  const [lastDeletedTask, setLastDeletedTask] = useState(null); 

  const addTask = (text) => {
    if (text.trim() !== '') {
      const newTask = { id: Date.now(), text };
      setTasks(prev => [...prev, newTask]);
    }
  };

  const handleTaskCheck = (taskId) => { 
    setTasks(prev => {
      const taskToDelete = prev.find(t => t.id === taskId);
      setLastDeletedTask(taskToDelete); 
      return prev.filter(task => task.id !== taskId);
    });
  };

  const clearAllTasks = () => {
    setTasks([]);
  };

  const undoDelete = () => {
    if (lastDeletedTask) {
      setTasks(prev => [...prev, lastDeletedTask]);
      setLastDeletedTask(null);
    }
  };

  return (
    <div>
      <h1>TO-DO LIST</h1>
      <TodoForm onAddTask={addTask} />
      <TodoList tasks={tasks} onTaskCheck={handleTaskCheck} />
      <FilterButtons
        onClearAll={clearAllTasks}
        onUndoDelete={undoDelete} 
      />
    </div>
  );
}

export default App;
