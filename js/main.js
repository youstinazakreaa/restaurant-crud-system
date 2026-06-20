let nameInput = document.getElementById("name");
let priceInput = document.getElementById("price");
let amountInput = document.getElementById("amount");
let categoryInput = document.getElementById("category");
let imgInput = document.getElementById("img");
let ordercount = document.getElementById("ordercount");
let tbody = document.getElementById("tbody");
let addbtn = document.getElementById("addbtn");
let emptyorder=document.getElementById ("emptyorder");
let layout=document.getElementById("layout");

let id = 1;

let count = 0;
let orders = JSON.parse(localStorage.getItem("orders"));

//زر اضافة الاوردر


addbtn.onclick = function () {
  let name = nameInput.value;
  let price = priceInput.value;
  let amount = amountInput.value;
  let category = categoryInput.value;
  let img = imgInput.value;

  if (name && price && amount && category && img) {
    let newrow = `
      <tr>
        <td>${id}</td>
        <td>${name}</td>
        <td>${price}</td>
        <td>${amount}</td>
        <td>${category}</td>
        <td><img src="${img}" width="50"></td>
        <td><i onclick="showmodel('${img}', '${name}', '${price}', '${category}', '${amount}')" class="fas fa-eye text-info"></i></td>
        <td><i  onclick ="edititem(this)"class="fas fa-edit text-warning"></i></td>
        <td><i onclick ="deletitem(this)"class="fas fa-trash text-danger"></i></td>
      </tr>
    `;

    tbody.innerHTML += newrow;
    id++;

  
    nameInput.value = "";
    priceInput.value = "";
    amountInput.value = "";
    categoryInput.value = "";
    imgInput.value = "";
    emptyorder.classList.add("none");
    count++;
    ordercount.textContent = count;

    

    
  } else {
    alert("please add all inputs");
  }
};
function saveorders() {
  localStorage.setItem("orders", JSON.stringify(orders));
}


//زر show يظهر modal

let showmodel = (img, name, price, category, amount) => {
  layout.classList.remove("none");
  layout.innerHTML = `
    <div class="container-fluid" style="width: 350px; height: 100%; display: flex; justify-content: center; align-items: center;">
      <div class="card" style="width: 400px;">
        <img src="${img}" class="card-img-top" alt="Product Image">
        <hr>
        <div class="card-body"style="width: 300px;>
          <p class="card-title">dish name:${name}</p>
          <p class="card-text">Price: ${price} </p>
          <p class="card-text">Category: ${category}</p>
          <p class="card-text">Amount: ${amount}</p>
          <button class="btn btn-danger" onclick="closemodel()">Close</button>
        </div>
      </div>
    </div>
  `;
};

function closemodel() {
  layout.classList.add("none");
  layout.innerHTML = "";
};
//زر delet aall
deleteallbtn.onclick=()=>{
  if (window.confirm("Are you sure?")) {
  tbody.innerHTML = "";
  count = 0;
  ordercount.textContent = count;
  emptyorder.classList.remove("none");
  id = 1;
  saveorders();
   }
};
//زر delet item
let deletitem =(order)=>{
if(confirm("are you sure delet item?")){
  order.closest("tr").remove();
  count--;
  ordercount.textContent=count;
  if(count===0){
    emptyorder.classList.remove("none");
    saveorders();
  }
}
};



// زر Edit
let edititem = (icon) => {
  let row = icon.closest("tr");
  let cells = row.querySelectorAll("td");

  
  nameInput.value = cells[1].textContent;
  priceInput.value = cells[2].textContent;
  amountInput.value = cells[3].textContent;
  categoryInput.value = cells[4].textContent;
  imgInput.value = cells[5].querySelector("img").src;
    row.remove();
  count--;
  ordercount.textContent = count;
  if (count === 0) {
    emptyorder.classList.remove("none");
    saveorders();
}
};
