export default class BankAccount {

    private accountHolder: string;
    private balance: number;

    constructor(accountHolder: string, balance: number) {
        this.accountHolder = accountHolder;
        this.balance = balance;

    }

    deposit(amount: number): void {
        if (amount <= 0) {
            console.warn("Cannot withdraw money less than 0");
            return; 
        }
        this.balance += amount
    }

    withdraw(amount: number): void {
        if (amount <= 0) {
            console.warn("Cannot withdraw money less than 0");
            return; 
        }
        if (amount > this.balance) {
            console.warn("Withdraw amount is higher than total balance");
            return; 
        }
        this.balance -= amount
    }

    getBalance(): number {
        return this.balance
    }

    showInfo(): void {
        console.log("Account Holder", this.accountHolder)
        console.log("Balance", this.balance)
    }
}