let numbers = [3, 8, 10, 11]

let somma = numbers.reduce((acc, num) => acc + num, 0)
console.log(somma);

let media = somma / numbers.length
console.log(media);

let mediaMinori = numbers.filter(num => num < media)
console.log(mediaMinori);