import BankAccount from "./bank-account.ts";
import { createInterface } from "node:readline/promises";

let bankaccount = null

const actions = [
    async function(rl: any){
        bankaccount.showInfo()
    },
    async function(rl: any){
        const amount = await rl.question("Deposit: \n");
        bankaccount.deposit(Number(amount))
        console.log("Deposited")
    },
    async function(rl: any){
        const amount = await rl.question("Withdrew: \n");
        bankaccount.deposit(Number(amount))
        console.log("Withdrew")
    },
    async function(rl: any){
        rl.close();
    },
]

async function menu() {
    if (bankaccount == null){return}
    console.log("\n")

    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    const action = await rl.question(`--- Bank Account ---
        \n  1. Show balance
        \n  2. Deposit money
        \n  3. Withdraw money
        \n  4. Exit
        \n`
    );

    console.log("\n")

    const func = actions[Number(action)-1]
    if (func){
        await func(rl)
    }else{
        console.log("Invalid command")
    }

    rl.close();

    if (action == "4"){return}

    menu()
}

async function main() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    const name = await rl.question("What is your name?\n");
    const bal = await rl.question("What is your starting balance?\n");
    
    bankaccount = new BankAccount(name, Number(bal))
    bankaccount.showInfo()

    rl.close();

    menu()
}

main();