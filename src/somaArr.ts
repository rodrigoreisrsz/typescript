let numbers: number[] = [1,3,4]

export function somaArr(arr: number[]) : number{
    return arr.reduce((number1, number2) => number1 + number2, 0)
}
console.log(somaArr(numbers))