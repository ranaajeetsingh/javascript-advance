// function sayMyName(name){
//     console.log(`My name is ${name}`)
// }

// sayMyName('Walter White')
// sayMyName('Heisenberg')

globalThis.name = 'Superman'

// Implicit Binding

const person = {
    name: "Ajeet",
    sayMyName: function(){
        console.log(`My name is ${this.name}`)
    }
}

person.sayMyName()

// Explicit Binding

function sayMyName(){
    console.log(`My name is ${this.name}`)
}

sayMyName.call(person)

// New Binding

function Person(name){
    // this = {}
    this.name = name
}

const p1 = new Person('Ajeet')
const p2 = new Person('Singh')

console.log(p1.name, p2.name)

// Default Binding or fallback binding


sayMyName()