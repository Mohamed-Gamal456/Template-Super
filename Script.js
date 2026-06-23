//============get total=====================1
//============Delete========================5
//============Update========================6
//============Read Data=====================4
//============create product================2
//============search========================9
//============save local storage============7
//============clear input===================3
//============count=========================8
//============clean data


//==========================================
//=================Variable=================
//==========================================

const total = document.getElementById("total");
const price = document.getElementById("price");
const tax = document.getElementById("tax");
const discount = document.getElementById("discount");
const ads = document.getElementById("ads");
const name = document.getElementById("name");
const count = document.getElementById("count");
const category = document.getElementById("category");
const submit = document.getElementById("submit");

let tmp ; 
let mood = 'create'; 

//==========================================
//================Get-Total=================
//==========================================
function getTotal(){
    if(price.value != ''){
        let result = (+price.value + +tax.value + +ads.value) - +discount.value ;
        total.innerHTML = result;
        total.style.background = "rgb(2, 122, 2)";
    }else{
        total.style.background = "red";
        total.innerHTML = '';
    }
}

//==========================================
//=============create product===============
//==========================================

let data;
if(localStorage.getItem("products") != null){
    data = JSON.parse(localStorage.getItem("products"));
}else{
    data = [];
}

submit.onclick = function(){
    let newItem = {
        name : name.value,
        price : price.value,
        tax : tax.value,
        ads : ads.value,
        discount : discount.value,
        total : total.innerHTML,
        count : count.value,
        category : category.value,
    }
    if(mood === 'create'){
        if(name.value !='' && price.value !='' && category.value !=''){
            if(newItem.count > 1){
                for (let i=0; i < newItem.count; i++){
                    data.push(newItem);
                }
            }else{
                data.push(newItem);
            }
            clearInput();
        }else{
            alert("Please fill all inputs");
        }
    }else{
        data[tmp] = newItem;
        mood = 'create';
        submit.innerHTML = "Add Product"; //change button name
        count.style.display = "block";
        clearInput();
    }
    
    readData(); //read data after create
    localStorage.setItem("products", JSON.stringify(data)); //save data in local storage
    countProduct();
}

//==========================================
//===============clear input================
//==========================================

function clearInput(){
    name.value = '';
    price.value = '';
    tax.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    getTotal();
    total.style.background = "#ff0000";
    count.value = '';
    category.value = '';
}


//==========================================
//================Read Data=================
//==========================================
let tbody = document.querySelector("tbody");
function readData(){
    let tableData = '';
    for(let i = 0; i < data.length; i++){
        tableData += `
            <tr>
                <td>${i + 1}</td>
                <td>${data[i].name}</td>
                <td>${data[i].price}</td>
                <td>${data[i].tax}</td>
                <td>${data[i].ads}</td>
                <td>${data[i].discount}</td>
                <td>${data[i].total}</td>
                <td>${data[i].category}</td>
                <td><button onclick="updateBtn(${i})" id="update">Update</button></td>
                <td><button onclick="deleteBtn(${i})">Delete</button></td>
            </tr>
        `
    }
    tbody.innerHTML = tableData; //append data to table
    
}
readData();

//==========================================
//=================Delete===================
//==========================================

function deleteBtn(index){
    data.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(data));
    readData(); //read data after delete
}
//==========================================
//===============Delete All=================
//==========================================
function deleteAll(){
    data.splice(0);
    localStorage.clear();
    readData(); //read data after delete all
    countProduct(); //number of data after delete all
}


//==========================================
//==================count===================
//==========================================
let deletaAllElement = document.getElementById("deleta-All");

function countProduct(){
    deletaAllElement.innerHTML = `Delete All (${data.length})`;
}
countProduct();
//==========================================
//=================Update===================
//==========================================
function updateBtn(index){
    name.value = data[index].name;
    price.value = data[index].price;
    tax.value = data[index].tax;
    ads.value = data[index].ads;
    discount.value = data[index].discount;
    total.innerHTML = data[index].total;
    count.style.display = "none";
    category.value = data[index].category;
    submit.innerHTML = "Update";
    tmp = index;
    mood = 'update';
    scrollTo({
        behavior: "smooth",
        left: 0,
        top: 0
    });
    getTotal();
}


//==========================================
//=================search===================
//==========================================

// -----------search Mood-----------
let searchMood = 'name';
function searchMoodFun(id){
    let search = document.getElementById("Search");
    if(id === 'searchName'){
        searchMood = 'name';
    }else{
        searchMood = 'category';
    }
    search.placeholder = `Search By ${searchMood}`;
    search.focus();
    search.value = '';
    readData();
}

// -----------search-----------

function searchProduct(value){
    let table = '';
    for(let i = 0; i < data.length; i++){
        if(searchMood === 'name'){
            if(data[i].name.toLowerCase().includes(value.toLowerCase())){
                table += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${data[i].name}</td>
                        <td>${data[i].price}</td>
                        <td>${data[i].tax}</td>
                        <td>${data[i].ads}</td>
                        <td>${data[i].discount}</td>
                        <td>${data[i].total}</td>
                        <td>${data[i].category}</td>
                        <td><button onclick="updateBtn(${i})" id="update">Update</button></td>
                        <td><button onclick="deleteBtn(${i})">Delete</button></td>
                    </tr>
                `;
                
            }
        }else{
            if(data[i].category.toLowerCase().includes(value.toLowerCase())){
                table += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${data[i].name}</td>
                        <td>${data[i].price}</td>
                        <td>${data[i].tax}</td>
                        <td>${data[i].ads}</td>
                        <td>${data[i].discount}</td>
                        <td>${data[i].total}</td>
                        <td>${data[i].category}</td>
                        <td><button onclick="updateBtn(${i})" id="update">Update</button></td>
                        <td><button onclick="deleteBtn(${i})">Delete</button></td>
                    </tr>
                `;
                
            }
        } 
    }
    tbody.innerHTML = table;
}