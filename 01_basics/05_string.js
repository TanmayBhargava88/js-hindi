const name = "tanmay"
const repoCount = 21

// console.log(name + repoCount  +  " Value");


console.log(`Hello my name is ${name} and my repo count is ${repoCount}`); // backtick


const gameName = new String('tanmay-hc')


console.log(gameName[0]);
console.log(gameName.__proto__);


console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('t'));

const newString = gameName.substring(0, 4) // issme negative value nhi de sakte hai
console.log(newString);


const anotherString = gameName.slice(-6, 4)
console.log(anotherString);


const newStringOne = "   tanmay   "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "http://tanmay.com/tanmay%21bhargava"
console.log(url.replace('%21', '-'))

console.log(url.includes('bhargava'))


console.log(gameName.split('-'));








