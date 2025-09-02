let fullName: string = "John Doe";
let age: number = 20;
let isStudent: boolean = true;
let scores: number[] = [80, 90, 100];
let person: [string, number] = ["John Doe", 100];


document.write("fullName : " + fullName + "<br>");
document.write("age : " + age + "<br>");
document.write("isStudent : " + isStudent + "<br>");
document.write("scores : " + scores + "<br>");
document.write("person : " + JSON.stringify(person) + "<br>");