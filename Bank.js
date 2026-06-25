let accounts = [];

function createAccount(accNo, name, balance) {
    accounts.push({
        accNo: accNo,
        name: name,
        balance: balance
    });

    console.log("Account Created");
}

function deposit(accNo, amount) {
    for (let i = 0; i < accounts.length; i++) {
        if (accounts[i].accNo === accNo) {
            accounts[i].balance += amount;
            console.log("Amount Deposited");
            return;
        }
    }

    console.log("Account Not Found");
}

function withdraw(accNo, amount) {
    for (let i = 0; i < accounts.length; i++) {
        if (accounts[i].accNo === accNo) {

            if (accounts[i].balance >= amount) {
                accounts[i].balance -= amount;
                console.log("Withdrawal Successful");
            } else {
                console.log("Insufficient Balance");
            }

            return;
        }
    }

    console.log("Account Not Found");
}

function checkBalance(accNo) {
    for (let i = 0; i < accounts.length; i++) {
        if (accounts[i].accNo === accNo) {
            console.log("Balance =", accounts[i].balance);
            return;
        }
    }

    console.log("Account Not Found");
}


// // Testing

// createAccount(101, "Hemanth", 5000);

// deposit(101, 1000);

// withdraw(101, 2000);

// checkBalance(101);
