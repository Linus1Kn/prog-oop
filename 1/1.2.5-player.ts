class Player {
    name: string;
    health: number;
    score: number;

    constructor(name: string) {
        this.name = name;
        this.health = 100;
        this.score = 0;
    }

    takeDamage(amount: number): void {
        this.health = this.health - amount;
    }
    heal(amount: number): void {
        this.health = this.health + amount;
    }
    addScore(amount: number): void {
        this.score = this.score + amount;
    }
    showInfo(): void {
        console.log("Name:", this.name);
        console.log("Health:", this.health);
        console.log("Score:", this.score);
    }
}


const player1 = new Player("Alex");
player1.takeDamage(25);
player1.heal(5);
player1.addScore(50);
player1.showInfo();

const player2 = new Player("Steve");
player2.addScore(5);
player2.showInfo();