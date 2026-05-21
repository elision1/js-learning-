const tasks = [
    { id: 1, text: "Выучить map", done: false },
    {id: 2, text: "Сделать lesson4", done: true},
]

function addTask(newText) {
    tasks.push({
        id: tasks.length + 1,
        text: newText,
        done: false
    })

}

function listTasks() {
    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];
        console.log(task.id, task.text, task.done);
    }
}

function completeTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.done = true;
    } else { 
        console.log("Задача не найдена");
    }
}

function listActive() {
   const activeTask = tasks.filter(task => task.done === false);
   activeTask.forEach (task => {
    console.log(`- ${task.text}`);
   });
}

addTask("Написать текст");
completeTask(1);
listTasks();
listActive();



