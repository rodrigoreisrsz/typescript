type Programmer = {
    name: string;
    age: number;
    contact: {email: string, number: number}
}

export function showProgrammer(programmer: Programmer){
    console.log(programmer)

}

showProgrammer({
    name: 'Rodrigo',
    age: 19,
    contact: {
        email : 'rodrigo@gmail.com',
        number : 71999237495
    }
})