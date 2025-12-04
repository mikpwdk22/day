class bankAccount {
    balance: number = 0;

    constructor(_balance: number) {
        this.balance = _balance
    };

    deposit(amount: number) {
        this.balance += amount;
    }

    getBalance() {
        return this.balance
    }
}

const accountCustomer1 = new bankAccount(10000000);