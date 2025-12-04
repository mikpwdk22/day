class bankAccount {
    private balance: number = 0;

    constructor(_balance: number) {
        this.balance = _balance
    };

    set deposit(amount: number) {
        this.balance += amount;
    }

    get getBalance() {
        return this.balance
    }
}

const accountCustomer1 = new bankAccount(10000000);
accountCustomer1.deposit
console.log(accountCustomer1.getBalance);
//accountCustomer1.balance = 300000;
//console.log(accountCustomer1);