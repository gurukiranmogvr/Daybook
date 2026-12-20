const totalTasks = 20;
let completedTasks = 8;

function getRemaining() {
    return totalTasks - completedTasks;
}

function completeTask() {
    completedTasks++;
}

function getPercentage() {
    return completedTasks / totalTasks * 100;
}

console.log("Remaining:", getRemaining());

completeTask();

console.log("Completed:", completedTasks);
console.log("Remaining:", getRemaining());
console.log("Progress:", getPercentage() + "%");