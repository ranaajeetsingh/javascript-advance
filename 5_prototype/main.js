function Person(fName, lName) {
    this.fName = fName
    this.lName= lName
}

const person1 = new Person('Bruce','Wayne')
const person2 = new Person('Clark','Kent')

// person1.getFullName = function(){
//     return this.fName + ' ' + this.lName
// }

Person.prototype.getFullName = function(){
    return this.fName + ' ' + this.lName
}

console.log(person1.getFullName());
console.log(person2.getFullName());