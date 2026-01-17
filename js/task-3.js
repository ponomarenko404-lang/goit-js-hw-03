function filterArray(numbers, value) {
    const element = [];

    for (let x = 0; x < numbers.length; x++) {
        if (numbers[x] > value) {
            element.push(numbers[x]);
        }
    }
    return element;
}
console.log(filterArray([1, 2, 3, 4, 5], 3));
console.log(filterArray([1, 2, 3, 4, 5], 4));
console.log(filterArray([1, 2, 3, 4, 5], 5));
console.log(filterArray([12, 24, 8, 41, 76], 38));
console.log(filterArray([12, 24, 8, 41, 76], 20)); 