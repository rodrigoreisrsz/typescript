type Celular = {
    name: string;
    price: number
}


export function createCellPhone(celular: Celular){
    console.log(celular)

}

createCellPhone({
    name: 'Iphone',
    price: 18000
})