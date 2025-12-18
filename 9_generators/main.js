function normalFunction(){
    console.log('Hello')
    console.log('World')
}

normalFunction()

function* generatorFunction(){
    yield 'Hello'
    yield 'World'
}

const generatorObject = generatorFunction()

for( const word of generatorObject){
    console.log(word)
}


const obj = {
    [Symbol.iterator]: function(){ //
        let step = 0 //
        const iterator = {
            next: function(){ //
                step++
                if( step === 1 ){
                    return {value:'Hello',done: false} //
                } else if( step === 2){
                    return {value:'World',done: false}
                } 
                return {value: undefined, done: true}
            }
        }
        return iterator
    }
}

for( const word of obj){
    console.log(word)
}