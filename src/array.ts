let nomes: string[] = ["Rodrigo", "Reis"]

export function toUpperCaseStrings(arr: string[]){
    return arr.map(value => value.toUpperCase())
}

console.log(toUpperCaseStrings(nomes))