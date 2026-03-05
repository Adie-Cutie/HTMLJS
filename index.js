console.log("Hello World");
let a=10;
let b=20;
console.log(`The sum of ${a} and ${b} is ${a + b}`);

let arr=[1,2,3,4,5];

arr.forEach((element) => {
    console.log(element);
});

arr.forEach(e => console.log(e));

for(let i=0; i<arr.length; i++){
    console.log(arr[i]);
}

for(let element of arr){
    console.log(element);
}

arr.filter(e => e%2==0).forEach(e => console.log(e));

// let evenNumbers = arr.filter(e => e%2==0);
// console.log(evenNumbers);

arr.map(e => e*2).forEach(e => console.log('double: ' + e));
arr.sort((a,b) => a-b).forEach(e => console.log('sorted: ' + e));

let arr2=[6,7,8,9,10];
// console.log(arr.concat(arr2));
arr2=[...arr,...arr2];
console.log(arr2);

// let -> block scope
// var -> function scope
// const -> block scope and cannot be reassigned

function test(){
    var x=10;
    console.log(x);
}
test();
// console.log(x); ReferenceError: x is not defined

[x,y, ...abc] = arr;
console.log(x,y,abc); // 1, 2, [3, 4, 5]
console.log(x,y, ...abc); // 1, 2, 3, 4, 5

const sum=(...num)=> {
    let total=0;
    num.forEach(e => total+=e);
    return total;
}
console.log(sum(1,2,3,4,5)); // 15
console.log(sum(arr)); // 15
console.log(sum(...arr)); // 15


// JSON -> JavaScript Object Notation
let obj = {
    name: "John",
    age: 30,
    city: "New York"
};
console.log(obj); // { name: 'John', age: 30, city: 'New York' }
console.log(obj.name); // John
console.log(obj['age']); // 30

let jsonString = JSON.stringify(obj);
console.log(jsonString); // {"name":"John","age":30,"city":"New York"}
let jsonObj = JSON.parse(jsonString);
console.log(jsonObj); // { name: 'John', age: 30, city: 'New York' }

let obj2 = {
    name: "Jane",
    age: 25,
    city: "Los Angeles"
};
console.log(obj2); // { name: 'Jane', age: 25, city: 'Los Angeles' }
console.log({...obj,...obj2}); // { name: 'Jane', age: 25, city: 'Los Angeles' } 
// obj2 properties overwrite obj properties

obj2.name = "Doe";
console.log(obj2); // { name: 'Doe', age: 25, city: 'Los Angeles' }
console.log(obj); // { name: 'John', age: 30, city: 'New York' } 
// obj is not affected by changes in obj2