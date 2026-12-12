var plus = document.getElementById("add");
var popupoverlay = document.getElementById("popup-overlay");
var popupcontainer = document.getElementById("popup-container");
var close = document.getElementById("close");
plus.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupcontainer.style.display = "block";
});
close.addEventListener("click", function () {
  popupcontainer.style.display = "none";
  popupoverlay.style.display = "none";
});
//selecting box-container,name,bookname,short-dis,insert
var container = document.getElementById("box-container");
var insert = document.getElementById("insert");
insert.addEventListener("click", function () {
  var name = document.getElementById("name");
  var bookname = document.getElementById("bookname");
  var shortdis = document.getElementById("short-dis");
  var div = document.createElement("div");
  div.setAttribute("id", "box1");
  div.innerHTML = `
    <h2>${name.value}</h2>
    <h5>${bookname.value}</h5>
    <p>${shortdis.value}</p>
    <button onclick='Delete(event)'>Delete</button>
    `;
  container.append(div);
  popupcontainer.style.display = "none";
  popupoverlay.style.display = "none";
});
function Delete(event) {
  event.target.parentElement.remove();
}
