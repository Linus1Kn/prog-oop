export default class Character {

    private _name: string
    private _health: number
    private _maxHealth: number

    constructor(name: string, maxHealth : number) {
        this._name =        name;
        this._health =      maxHealth;
        this._maxHealth =   maxHealth;
    }

    get name(): string {
        return this._name;
    }

    get health(): number {
        return this._health;
    }

    get maxHealth(): number {
        return this._maxHealth;
    }

    takeDamage(damage: number): void {
        if (damage <= 0) {return}
        let newHealth = this._health - damage
        newHealth = Math.max(newHealth, 0)
        this._health = newHealth
    }
    heal(heal: number): void {
        if (heal <= 0) {return}
        let newHealth = this._health + heal
        newHealth = Math.min(newHealth, this._maxHealth)
        this._health = newHealth
    }

    isAlive(): boolean {
        return this._health > 0
    }

    showInfo(): void {
        console.log("Character: ", this._name)
        console.log("Health: ", this._health, "/", this._maxHealth)
    }
}