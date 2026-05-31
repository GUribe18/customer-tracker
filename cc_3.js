let customers = [
    {
        name: "Joe Smith",
        email:"Joesmith@email.com",
        purchases: ["mouse","Keyboard"]
    },
    {
        name: "Bob Scott",
        email:"Bobscott@email.com",
        purchases: ["headphones","mouse"]
    },
    {
        name: "Jane Doe",
        email: "janedoe@email.com",
        purchases: ["phone","tablet"]
    }
];

customers.push({
    name: "Mike Williams",
    email: "Mikewilliams@email.com",
    purchases: ["laptop","mouse"]

});

customers.shift();
customers[0].email = "Joe@email.com";
customers[1].purchases.push("keyboard");

customers.forEach(customer => {
    console.log(
        `${customer.name} | ${customer.email} | TotalPurchases: ${customer.purchases.length}`
    );
});