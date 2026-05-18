const listOfTasks = document.createElement("ul");
document.body.appendChild(listOfTasks);
// const exampleTask = document.createElement("li");
// exampleTask.textContent = "test list element";
// const exampleButtonForTask = document.createElement("button");
// exampleButtonForTask.textContent = "sample button";
// exampleTask.appendChild(exampleButtonForTask);
// listOfTasks.appendChild(exampleTask);

const inputFormContent = document.querySelector("#item");


const addItemButton = document.querySelector("#addItemButton");
addItemButton.addEventListener('click', (event) => { 
    event.preventDefault();
    console.log(event.target);
    console.log(inputFormContent.value);
    const newTask = document.createElement("li");
    newTask.textContent = inputFormContent.value;
    const deleteButtonForTask = document.createElement("button");
    deleteButtonForTask.textContent = "Delete Task";
    deleteButtonForTask.style.color = "black";
    deleteButtonForTask.addEventListener('click', () =>{
        newTask.remove(newTask);
    })
    newTask.appendChild(deleteButtonForTask);
    listOfTasks.append(newTask);
    inputFormContent.value = "";
    inputFormContent.focus();
})


