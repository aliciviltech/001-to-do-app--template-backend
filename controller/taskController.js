let AllTasks = [
    {
        id:1,
        title:'Go for interview',
        completed:false
    }
]

const generateId = ()=>{
    let random = Math.floor(Math.random()*AllTasks.length*600000);
    const allIds = AllTasks.map(task=>task.id)
    
    if(allIds.includes(random)){
        generateId()
    }
    return random
}


export const viewTask = (req,res)=>{
    res.status(200).json({allTasks:AllTasks})
}

export const addTask = (req,res)=>{
    const taskInputs = req.body;

    const newTask = {
        id: generateId(),
        ...taskInputs
    }

    AllTasks.push(newTask);
    res.status(201).json({message:'Task added successfully', allTasks:AllTasks})
}

export const deleteTask = (req,res)=>{
    const id = req.params.id;
    AllTasks = AllTasks.filter((task)=>task.id !== Number(id))
    res.status(201).json({message:'Task added successfully', allTasks:AllTasks})
}

export const updateTask = (req,res)=>{
    const newTask = req.body;
    AllTasks = AllTasks.map((task)=> {
        if(task.id === newTask.id){
            return newTask
        }   
        return task
    })
    res.status(201).json({message:'Task added successfully', allTasks:AllTasks})
}