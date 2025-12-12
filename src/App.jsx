import { use, useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import AddTask from './components/AddTask'
import Tasks from './components/Tasks'
import { v4 } from 'uuid'

function App() {

    const [tasks, setTasks] = useState( JSON.parse(localStorage.getItem('tasks')) || [{
      id: 1,
      title: 'Estudar React',
      description: 'Estudar React do básico ao avançado',
      completed: false,
    },
    {
      id: 2,
      title: 'Estudar JavaScript',
      description: 'Estudar JavaScript do básico ao avançado',
      completed: true,
    },
    {
      id: 3,
      title: 'Estudar TailwindCSS',
      description: 'Estudar TailwindCSS do básico ao avançado',
      completed: false,
    }]);

    function onTaskClick(taskId) {
      const newTasks = tasks.map((task) => {
        
        if (task.id === taskId) {
          return {
            ...task,
            completed: !task.completed,
          };
        }
        return task;
      });
      
      setTasks(newTasks);
    }

    function onDeleteTaskClick(taskId) {
      const newTasks = tasks.filter((task) => task.id !== taskId);
      setTasks(newTasks);
    }

    function onAddTaskClick(title, description) {
      const newTask = {
        id: v4(),
        title,
        description,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }

    useEffect(() => {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    return (
    
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      
      <div className="w-[500px] space-y-4">
        
        <AddTask onAddTaskClick={onAddTaskClick} />
        <Tasks tasks={tasks} onTaskClick={onTaskClick} onDeleteTaskClick={onDeleteTaskClick} />
              
      </div>
    
    </div>
  )
}

export default App
