const form = document.querySelector("form");
const ul = document.querySelector("ul");
let arr = JSON.parse(localStorage.getItem("user"))||[];
let editid=null
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newform = new FormData(form);
  const obj = {};
  for (let [key, value] of newform.entries()) {
    obj[key] = value;
  }
  if (editid!==null) {
    arr=arr.map((list)=>list.id===editid?{...list,...obj}:list)
    editid=null
} else {
     obj.id = arr.length + 1;
  arr.push(obj);
  }
 
  rendertask(arr);
});
function rendertask(arr) {
  ul.innerHTML = `
    ${arr
      .map(
        (list, indx) => `
         <li  class="flex items-center gap-3 p-3 ">
            <div>${indx + 1}</div>
            <div class="flex-1">
              ${list.studentname}
            </div>
            <div>
              <button onclick="handleedit(${list.id})" class=" px-3 bg-blue-400 cursor-pointer">EDIT</button>
            </div>
             <div>
              <button onclick="handledelete(${list.id})" class=" px-3 bg-red-500 cursor-pointer">DELETE</button>
            </div>
          </li>`
      )
      .join("")}`;
}
function handleedit(id) {
    const listfound=arr.find((list)=>list.id===id)
    const allinputs=form.querySelectorAll("input")

    allinputs.forEach((input)=>{
        const inputname=input.name
        input.value=listfound[inputname]
    })
    editid=id
}
function handledelete(id) {
    arr=arr.filter((list)=>list.id !== id)
    rendertask(arr)
    localStorage.setItem("user",JSON.stringify(arr))
}
