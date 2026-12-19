class User{
    id: number;
    name: string;

    constructor(name: string, id: number){
        this.name = name;
        this.id = id;

    }
}
const user: User = new User('Rodrigo', 1)
console.log(user)