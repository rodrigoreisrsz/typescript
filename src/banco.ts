class banco {
    private name: string
    private users: User[] = [];


    constructor(name: string){
        this.name = name;
    }

    addUser(user: User) : void{
        this.users.push(user)
    }
}

let newUser = "Rodrigo"