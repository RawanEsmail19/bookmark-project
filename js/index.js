var siteName =document.getElementById("siteName");
var siteUrl=document.getElementById("siteUrl");
var rowsTable=[]
 
if (localStorage.getItem("row")!==null){
    rowsTable=JSON.parse(localStorage.getItem("row"))
    display();
    console.log(rowsTable);
}

function addToTable(){
    if(bookMarkValidation(siteName)&&bookMarkValidation(siteUrl)){
          var row ={
        name:siteName.value,
        link:siteUrl.value
        }
    rowsTable.push(row);
    localStorage.setItem("row",JSON.stringify(rowsTable));
    display()
    clear();
    }
    else{
        Swal.fire({
        html: `
        <div class="ale">
          <div class=cicle>
            <span class="red"></span>
            <span class="yellow"></span>
            <span class="green"></span>
          </div>
            <h2>Site Name or Url is not valid, Please follow the rules below :</h2>
            <p><i class="fa-regular fa-circle-right" style="color: #6f3506;"></i>Site name must contain at least 3 characters</p>
            <p><i class="fa-regular fa-circle-right" style="color: #6f3506;"></i>Site URL must be a valid one</p>
        </div>
        `,
        confirmButtonText: '<i class="x fa-solid fa-xmark fa-lg " style="color: #0a0a0a; "></i>'
        });

        }
   
}
 
function display(){
    cartona=``;
    for(i=0;i<rowsTable.length;i++){
        cartona+=`<tr>
            <td class="text-center">${i+1}</td>
            <td class="text-center">${rowsTable[i].name}</td>
            <td class="text-center">
            <a href="${rowsTable[i].link} target="_blank" class="btn btn-visit text-white">
                    <i class="fa-solid fa-eye "></i>
                    visit
            </a>
            </td>
            <td class="text-center">
                <button onclick="deleteRow(${i})" type="button" class="btn bg-danger text-white">
                    <i class="fa-solid fa-trash-can"></i>
                    Delete
                </button>
            </td>
        </tr>`
    }
    document.getElementById("rowData").innerHTML=cartona;
}
function clear(){
    siteName.value=null;
    siteUrl.value=null;
    siteName.classList.remove("is-valid")
    siteUrl.classList.remove("is-valid")
}
function deleteRow(i){
    rowsTable.splice(i,1);
    display();
    localStorage.setItem("row",JSON.stringify(rowsTable));
}

function bookMarkValidation(ele){
    var rejex={
        siteName:/^[A-Z][a-z]{3,8}$/,
        siteUrl:/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}([\/?#][^\s]*)?$/
    }
   if(rejex[ele.id].test(ele.value)) {
     ele.classList.remove("is-invalid");
      ele.classList.add("is-valid");
      return true;
   }
   else{
       ele.classList.remove("is-valid");
      ele.classList.add("is-invalid");
      return false;
   }
} 
 