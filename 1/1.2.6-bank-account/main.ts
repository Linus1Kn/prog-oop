import BankAccount from "./bank-account.js";

const account1 = new BankAccount("John Doe", 0);

account1.deposit(100);
account1.deposit(5.50);

account1.withdraw(25);
account1.withdraw(0.50);

account1.deposit(-100);
account1.withdraw(-100);

account1.withdraw(100000);

const currentBalance = account1.getBalance();
console.log(currentBalance);

account1.showInfo();