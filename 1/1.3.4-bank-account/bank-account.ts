export default class BankAccount {

    private _accountHolder: string;
    private _balance: number;

    constructor(accountHolder: string, balance: number) {
        this._accountHolder = accountHolder;
        this._balance = balance;

    }

    deposit(amount: number): void {
        if (amount <= 0) {
            console.warn("Cannot withdraw money less than 0");
            return; 
        }
        this._balance += amount
    }

    withdraw(amount: number): void {
        if (amount <= 0) {
            console.warn("Cannot withdraw money less than 0");
            return; 
        }
        if (amount > this._balance) {
            console.warn("Withdraw amount is higher than total balance");
            return; 
        }
        this._balance -= amount
    }

    getBalance(): number {
        return this._balance
    }

    showInfo(): void {
        console.log("Account Holder", this._accountHolder)
        console.log("Balance", this._balance)
    }

    get balance(): number {
        return this._balance;
    }

    get accountHolder(): string {
        return this._accountHolder;
    }
}