const readline = require("readline");

let employees = [];

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

function menu() {
console.log("\n1. Add Employee\n2. View Employees\n3. Exit");

rl.question("Choose option: ", (choice) => {
if (choice === "1") {
rl.question("Enter employee name: ", (name) => {
employees.push({ name });
console.log("Employee added!");
menu();
});
}
else if (choice === "2") {
console.log("\nEmployee List:");
console.log(employees);
menu();
}
else {
console.log("Exiting...");
rl.close();
}
});
}

menu();
