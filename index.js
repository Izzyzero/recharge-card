let Network = document.getElementById("network");
let Amount = document.getElementById("amount");
let Recharge_code = document.getElementById("recharge_code");
let Pin = document.getElementById("pin");
let generateBtn = document.getElementById("generateBtn");
let saveBtn = document.getElementById("saveBtn");
// let code =  " ";
let rechargeBtn = document.getElementById("rechargeBtn");
let users = [];
const stored = localStorage.getItem("usersData");

if (stored) {
    try {
        users = JSON.parse(stored);
    } catch (e) {
        users = [];
    }
}

dataDisplay();

function collectInputData() {
    let networkValue = document.getElementById("network").value;
    let amountValue = document.getElementById("amount").value;
    let rechargeValue = document.getElementById("recharge_code").value;
    // let pinValue = document.getElementById("pin").value
    

    



  
    let code = "";
    if (networkValue === "MTN") {
        code = `*555*${rechargeValue}#`;
    } else if (networkValue === "AIRTEL") {
        code = `*777*${rechargeValue}#`;
    } else if (networkValue === "GLO") {
        code = `*123*${rechargeValue}#`;
    } else if (networkValue === "9MOBILE") {
        code = `*909*${rechargeValue}#`;
    }

    let date = new Date()
    let dateCreated = `${date.getDate()}/${date.getMonth() + 1 }/${date.getFullYear()}`


    

    
    
    if (!networkValue || !amountValue || !rechargeValue) {
        alert("please select network and amount");
        return;
    }

    let user = {
        Network: networkValue,
        Amount: amountValue,
        Recharge_Code: rechargeValue,
        Code: code,
        Date: dateCreated,
        Status: "unused",
        DateUsed: ""
    };
    users.push(user);

    localStorage.setItem("usersData", JSON.stringify(users));
    
    Amount.value = "";
    Network.value = "";
    Recharge_code.value = "";

    dataDisplay();
    
    // cardStatus();

   
        
}
// rechargeBtn.addEventListener("click", rechargeCard())
saveBtn.addEventListener("click", collectInputData);
 function dataDisplay() {
            let tableBody = document.getElementById("tableBody");
            tableBody.innerHTML = "";
            users.forEach((user,index) => {
                let dataRow = document.createElement("tr");
                let statusClass = user.Status === "used" ? "used" : "unused";
                dataRow.innerHTML += `<th>${index + 1}</th>
<th>${user.Network}</th>
<th>${user.Amount}</th>
<th>${user.Recharge_Code}</th>
<th>${user.Code}</th>
<th><span class="badge ${statusClass}">${user.Status}</span></th>
<th>${user.Date}</th>
<th>${user.DateUsed || "not yet used"}</th>
<th><button class="btn small danger" style="background-color:var(--danger);" onclick="deleteRow(${index})">Delete</button></th>`;
                tableBody.appendChild(dataRow);
            });
 }
 function deleteRow(del) {
  users.splice(del, 1);
  dataDisplay();
    // persist
    localStorage.setItem("usersData", JSON.stringify(users));




    
 }
generateBtn.addEventListener("click" ,() => {

    Recharge_code.value = Math.floor( 10000000000 + Math.random() * 90000000000)
});
function rechargeCard() {
    let pinValue = document.getElementById("pin").value.trim();
  
    if (!pinValue) {
        alert("Please enter a pin/code to recharge");
        return;
    }
    
    const idx = users.findIndex(u => String(u.Recharge_Code) === pinValue || String(u.Code) === pinValue);

   
    if (idx === -1) {
        alert("Recharge code not found");
        return;
    }
    if (users[idx].Status === "used") {
        alert("This card has already been used");
        return;
    }
    if (users[idx]) {
         alert("Recharge Successful")
    }

     users[idx].Status = "used";

    
       
        
    
    const d = new Date();
    // users[idx].DateUsed = `${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
     users[idx].DateUsed = d.toLocaleDateString();
    dataDisplay();
    document.getElementById("pin").value = "";
    // persist
    localStorage.setItem("usersData", JSON.stringify(users));
}
rechargeBtn.addEventListener("click", rechargeCard)
