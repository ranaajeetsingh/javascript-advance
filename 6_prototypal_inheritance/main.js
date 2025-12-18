function Person(fName, lName) {
    this.fName = fName
    this.lName= lName
}

Person.prototype.getFullName = function(){
    return this.fName + ' ' + this.lName
}

function SuperHero(fName,lName){
    // this = {}
    Person.call(this,fName,lName)
    this.isSuperHero = true
}

SuperHero.prototype.fightCrime = function(){
    console.log('Fighting crime')
}

SuperHero.prototype = Object.create(Person.prototype)

const batman = new SuperHero('Bruce','Wayne');

console.log(batman.getFullName())

SuperHero.prototype.constructor = SuperHero