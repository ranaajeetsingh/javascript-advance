class Person{
    constructor(fName,lName){
        this.fName = fName
        this.lName = lName
    }

    sayMyName(){
        return this.fName + " " + this.lName
    }
}

const cp1 = new Person('Bruce','Wayne')
console.log(cp1.sayMyName())

class SuperHero extends Person{
    constructor(fName,lName){
        super(fName,lName)
        this.isSuperHero = true;
    }

    fightCrime(){
        console.log('Fighting crime')
    }
}

const batman = new SuperHero('Bruce','Wayne')
console.log(batman.sayMyName())