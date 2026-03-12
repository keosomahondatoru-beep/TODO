let tasksContainer = document.getElementById("tasks");
let addbtn = document.getElementById("addbtn");
let input = document.getElementById("taskInput");

let taskArray = JSON.parse(localStorage.getItem("tasks")) || [];

// display tasks
function loadTasks(){

    let cartona = "";

    taskArray.forEach(function(task, index){

        cartona += `
       <div class="task my-4">
         <div class="bg-secondary-subtle rounded-3 px-3 d-flex justify-content-between py-2"> 
          <div>
            <input class="big-check" type="checkbox" ${task.completed ? "checked" : ""}>
             <label class="${task.completed ? "done" : ""}">${task.text}</label>
          </div>
             <button data-index="${index}" class="remvebtn rounded-3 fw-bold bg-danger-subtle">Delete</button>
          </div>
        </div>`;
        
    })

    tasksContainer.innerHTML = cartona;
}

loadTasks();


// add task
function addTask(){

    let taskValue = input.value.trim();

    if(taskValue !== ""){

        let taskObject = {
            text: taskValue,
            completed: false
        };

        taskArray.push(taskObject);

        localStorage.setItem("tasks", JSON.stringify(taskArray));

        loadTasks();

        input.value = "";
    }
}


// add with button
addbtn.addEventListener("click", addTask);


// add with enter
document.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});


// delete task
tasksContainer.addEventListener("click", function(e){

    if(e.target.classList.contains("remvebtn")){

        let index = e.target.dataset.index;

        taskArray.splice(index,1);

        localStorage.setItem("tasks", JSON.stringify(taskArray));

        loadTasks();
    }

});


// complete task
tasksContainer.addEventListener("change", function(e){

    if(e.target.classList.contains("big-check")){

        let index = e.target.closest(".task").querySelector(".remvebtn").dataset.index;

        taskArray[index].completed = e.target.checked;

        localStorage.setItem("tasks", JSON.stringify(taskArray));

        loadTasks();
    }

});