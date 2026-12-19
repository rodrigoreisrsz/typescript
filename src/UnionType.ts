let shoppingCart = [200,200,'100', 'zap'] // array com união de tipos

export function totalize(values: Array<string | number>){ //função que pode receber dois tipos
    return values
        .map(value => typeof value == 'number' ? value
            : parseFloat(value)
        )
        .filter(value => !isNaN(value))
        //transforma todos valores em numbers
        .reduce((acumulador, somador) => acumulador + somador, 0)
}

console.log('Total: ', totalize(shoppingCart)) //chama a função passando a variavel como parametro