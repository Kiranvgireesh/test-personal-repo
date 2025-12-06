console.log("Hello from Kiran's personal GitHub account! 👋");
console.log("Testing multiple GitHub account setup...");

const testMultipleAccounts = () => {
    return {
        workAccount: "kiran.v.gireesh@sap.com",
        personalAccount: "kiran.v.gireesh@gmail.com", 
        status: "✅ Both accounts configured!",
        timestamp: new Date().toISOString()
    };
};

console.log(testMultipleAccounts());