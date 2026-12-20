const tasks = [
    { id: 1, title: "Learn JavaScript", completed: false },
    { id: 2, title: "Build Daybook", completed: true },
    { id: 3, title: "Learn Python", completed: false }
];

console.log(tasks[1].title);
tasks[0].completed = true ;
tasks.push({id: 4, title: "Learn PostgreSQL", completed: false});
const pendingTasks = tasks.filter(tasks => tasks.completed === false);