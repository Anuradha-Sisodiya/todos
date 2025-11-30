import Todo from "../Modles/todoModles.js"

export const todoCreate = async(req,res) =>{
    const todo = await Todo.create(req.body);
    res.json(todo);
};

export const todoShow = async(req,res) =>{
    const todos = await Todo.find();
    res.json(todos);
};

export const todoUpdate = async(req,res) =>{
    const update = await Todo.findByIdAndUpdate(req.params.id,req.body)
    res.json(update);
};

export const todoDelete = async(req,res) =>{
    await Todo.findByIdAndDelete(req.params.id);
    res.json({
        message:"Todo Deleted"
    });
};

export const todoDeleteAll = async(req,res) =>{
    await Todo.deleteMany({});
    res.json({message: "All todos deleted successfully"})
}