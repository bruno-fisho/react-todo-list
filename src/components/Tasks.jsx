import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronRightIcon, TrashIcon } from "lucide-react";

function Tasks({tasks, onTaskClick, onDeleteTaskClick}) {
    
    const navigate = useNavigate();
    
    function onSeeDetailsClick(task) {
    navigate(`/tasks?title=${task.title}&description=${task.description}`);
    }
    
    return <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
    
    {tasks.map((task) => (
        <li key={task.id} className = "flex gap-2"> 
            <button onClick={() => onTaskClick(task.id)} className = {`bg-slate-400 text-white w-full p-2 rounded-md text-left ${task.completed ? 'line-through opacity-50' : ''}`}> 
                {task.title}
            </button>
            <button onClick={() => onSeeDetailsClick(task)} className = "bg-slate-500 text-white p-2 rounded-md  hover:bg-slate-600"> 
                < ChevronRightIcon />
            </button>
            <button onClick={() => onDeleteTaskClick(task.id)} className = "bg-slate-500 text-white p-2 rounded-md  hover:bg-slate-600">
                < TrashIcon />
            </button>
        </li>
    ))}
    </ul>;
}

export default Tasks;