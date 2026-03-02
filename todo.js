const loadTodo=()=>{
    const url='https://jsonplaceholder.typicode.com/todos';
    fetch(url)
    .then(res=>res.json())
    .then(data=>todoList(data))
}; 

const todoList=(todos)=>{

    const todoContainer= document.getElementById('todo-container');
    todoContainer.innerHTML="";

    todos.forEach((todo)=>{
        console.log(todo);
       let div= document.createElement("div");
       div.innerHTML=`
       <div class="todo-card">
       <p>${todo.completed== true ? `<i class="fa-solid fa-square-check"></i>`:`<i class="fa-regular fa-square-check"></i>`}</p>
       <h4>${todo.title}</h4>
       </div>
       `
       todoContainer.appendChild(div);
    })
};

loadTodo();