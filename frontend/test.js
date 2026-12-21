const tasks = [
    { id: 1, title: "Learn JavaScript", completed: false },
    { id: 2, title: "Build Daybook", completed: true },
    { id: 3, title: "Learn Python", completed: false },
    { id: 4, title: "Learn CSS", completed: true }
];

for (let i = 0; i < tasks.length; i++) {
    console.log(tasks[i].title);
};
tasks.forEach(task => {
    console.log(task.title);
});
const completedTasks = tasks.filter(task => task.completed === true);
const tasktitles = tasks.map(task => task.title);
const incompleteTasks = tasks.filter(task => task.completed === false);
console.log(incompleteTasks.length);

function viewtaskstatus(){
    const totalTasks = tasks.length;
    const completedCount = completedTasks.length;
    const pendingCount = incompleteTasks.length;
    const completionPercentage = (completedCount / totalTasks) * 100;
    console.log("Total:", totalTasks);
    console.log("Completed:", completedCount);
    console.log("Pending:", pendingCount);
    console.log("Progress:", completionPercentage + "%");
};