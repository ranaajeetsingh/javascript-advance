# Iterables and Iterators - Why?

Iteration in JavaScript

```JavaScript
const str = 'Ajeet'

// for loop
for( let i = 0 ; i < str.length ; i++){
    console.log(str.charAt(i))
}
```

```JavaScript
const arr = ['A','j','e','e','t']

// for loop
for( let i = 0 ; i < arr.length ; i++){
    console.log(arr[i])
}
```

1. Diffculty in accessing the element
2. Difficult to manage iteration on the data for various types of data structures

There was a need to iterate over various data structures in a new way that abstracts away the complexity of accessing elements one by one and was at the same time uniform across the different data structures.

# Iterables and Iterators - Protocols

**For..of loop**

```JavaScript
const str = 'Ajeet'

for(const char for str){
    console.log(char)
}
```

```JavaScript
const arr = ['A','j','e','e','t']

for(const item for arr){
    console.log(item)
}
```

# Iterables and Iterators - What?

1. An object which implements the iterable protocol is called an iterable

2. For an object to be an iterable it must implement a method at the key [Symbol.iterator]

3. That method should not accept any argument and should return an object which conforms to the iterator protorcol

4. The iterator protocol decides whether an object is an iterator

5. The object must have a next() method that returns an object with two properties
   - value: which gives the current element
   - done: which is boolean value indicating whether or not there are any more elements that could be iterated upon. 