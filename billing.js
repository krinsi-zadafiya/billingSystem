let tshirts = [
    Denimshirt = { id: 101, type: " Denim shirt", price: 450 },
    Jeansshirt = { id: 102, type: " Jeans shirt", price: 750 },
    Casualshirt = { id: 103, type: "Casual shirt", price: 300 },
    Formalshirt = { id: 104, type: "Formal shirt", price: 650 },
    Cottonshirt = { id: 105, type: "Cotton shirt", price: 800 },
    Poloshirt = { id: 106, type: "Polo shirt", price: 920 }
];

const tbody = document.getElementById("tbl");
tshirts.forEach(element => {
    let row = document.createElement("tr");

    let data = document.createElement("td");
    data.innerHTML = element.id;
    data.style.paddingTop = "10px";
    data.style.paddingRight = "15px";
    row.append(data);

    let data1 = document.createElement("td");
    data1.innerHTML = element.type;
    data1.style.paddingTop = "10px";
    data1.style.paddingRight = "15px";
    row.append(data1);

    let data2 = document.createElement("td");
    data2.innerHTML = element.price;
    data2.style.paddingTop = "10px";
    data2.style.paddingRight = "12px";
    row.append(data2);

    let x = document.createElement("input");
    x.setAttribute("type", "number");
    let list = document.getElementsByTagName("input");
    for (let i = 0; i < list.length; i++) {
        list[i].setAttribute("id", "app" + i);
    }
    x.setAttribute("id", "app5");    // same change id value when object is changed.
    x.max = "9";
    x.min = "0";
    x.style.marginBottom = "5px";
    x.style.marginTop = "10px";
    row.append(x);

    let data3 = document.createElement("td");
    let i = document.createElement("i");
    let list1 = document.getElementsByTagName("i");
    for (let i = 0; i < list1.length; i++) {
        list1[i].setAttribute("id", "tot" + i);
    }
    i.setAttribute("id", "tot5");  // manually change id value when value of shirt type changes.
    data3.append(i);
    row.append(data3);
    console.log(row, "row");
    tbody.append(row);
});

function calculationoffer() {
    let finalResult = 0;
    let quantiy = [
        document.getElementById("app0").value,
        document.getElementById("app1").value,
        document.getElementById("app2").value,
        document.getElementById("app3").value,
        document.getElementById("app4").value,
        document.getElementById("app5").value
    ];

    for (let i = 0; i < tshirts.length; i++) {  // 0 1 2 3 4 5
        let currenttotal = tshirts[i].price * quantiy[i];
        let disamount = 0;

        if (quantiy[i] == 3) {
            alert("you get 10% off on shirt quantiy is more than 2.");
            disamount = currenttotal * 10 / 100;
        }
        if (quantiy[i] == 4) {
            alert("you get 25% off on shirt quantiy is more than 3.");
            disamount = currenttotal * 25 / 100;
        }
        if (quantiy[i] == 5) {
            alert("you get 30% off on shirt quantiy is more than 4.");
            disamount = currenttotal * 30 / 100;
        }
        if (quantiy[i] == 6) {
            alert("you get 35% off on shirt quantiy is more than 6.");
            disamount = currenttotal * 35 / 100;
        }
        if (quantiy[i] >= 7 && quantiy[i] <= 9) {
            alert("you get 40% off on shirt quantiy is more than 7 and less than 9.");
            disamount = currenttotal * 40 / 100;
        }
        if (quantiy[i] >= 10) {
            alert("you get 50% off on shirt quantiy is more than 10.");
            disamount = currenttotal * 50 / 100;
        }
        currenttotal -= disamount;   // currenttotal= currenttotal - disamount;
        finalResult += currenttotal; // finalResult = finalResult + currenttotal;
    }
    document.getElementById("totalamount").innerHTML = finalResult;
}

function calculateTotal(quantiy, price) {
    let currenttotal = quantiy * price;
    let disamount = 0;
    if (quantiy == 3) {
        disamount = currenttotal * 10 / 100;
    }
    if (quantiy == 4) {
        disamount = currenttotal * 25 / 100;
    }
    if (quantiy == 5) {
        disamount = currenttotal * 30 / 100;
    }
    if (quantiy == 6) {
        disamount = currenttotal * 35 / 100;
    }
    if (quantiy >= 7 && quantiy <= 9) {
        disamount = currenttotal * 40 / 100;
    }
    if (quantiy >= 10) {
        disamount = currenttotal * 50 / 100;
    }
    return (currenttotal - disamount);
}

for (let i = 0; i < tshirts.length; i++) {
    let quantval = document.getElementById(`${"app" + i}`);
    let total = document.getElementById(`${"tot" + i}`);
    let price = tshirts[i].price;

    quantval.addEventListener("input", () => {
        let quantiy = quantval.value;
        let newtotal = calculateTotal(quantiy, price);
        console.log(newtotal);
        total.innerHTML = newtotal;
    });
}