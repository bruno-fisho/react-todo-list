import { useState } from "react";
function AddTask({onAddTaskClick}) {
    
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    
    return <div className="bg-slate-200 p-6 rounded-md shadow flex flex-col space-y-4">
        
        <input 
            type="text" 
            placeholder="Digite o título da tarefa." 
            className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            
        />
        
        <input 
            type="text" 
            placeholder="Digite a descrição da tarefa." 
            className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
        />
        
        <button 
            className="bg-slate-500 text-white px-4 py-2 rounded-md hover:bg-slate-600"
            onClick={() => {
                if (!title || !description) {
                    return alert('Por favor, preencha todos os campos antes de adicionar a tarefa.');}
                
                onAddTaskClick(title, description);
            }}
        >
            
            Adicionar Tarefa

        </button>


    </div>;
}

export default AddTask;