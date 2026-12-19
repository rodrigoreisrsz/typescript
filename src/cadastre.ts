import promptSync from "prompt-sync";

const input = promptSync()

const receivedName = input('Write your name: ');
const receivedCpf = input('Write your CPF: ')


const name: Readonly<string> = receivedName
const cpf : Readonly<string> = receivedCpf


console.log("Succesfull! Welcome ", name)