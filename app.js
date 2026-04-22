(() => {
    const firebaseConfig = {
    apiKey: "AIzaSyCrGJYQ9kjaD8vcPU_kqAlpeegCWYAY2E4",
    authDomain: "courses-form-system.firebaseapp.com",
    projectId: "courses-form-system",
    storageBucket: "courses-form-system.firebasestorage.app",
    messagingSenderId: "65175865892",
    appId: "1:65175865892:web:7fa080d8ac3a42821e26b1"
  };
  firebase.initializeApp(firebaseConfig)
//   emailjs.init("asJNsQSb13iKU_WXJ");
})();


const showToast = (text) => {
    Toastify({
  text: text,
  duration: 3000,
//   destination: "https://github.com/apvarun/toastify-js",
//   newWindow: true,
//   close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();
}

let tbody = document.getElementById("tableBody")
const fetchData = async() => {
let data = await firebase.database().ref("students").get();
if(!data){
    tbody.innerHTML = `
    <tr class="empty-state-row"><td colspan="8" class="empty-state"><i class="fas fa-inbox"></i><br />No records found.</td></tr>
    `
 return
}
 
data = await data.val();
data = Object.values(data)
document.getElementById("totalStudentsCount").innerText = data.length
tbody.innerHTML = "";
renderData(data)
}
const renderData = (data) => {
data.map((v,i)=>{
tbody.innerHTML += `
        <tr>
          <td><strong>${v.name}</strong></td>
          <td>${v.fatherName}</td>
          <td>${v.email}</td>
          <td>${v.phone}</td>
          <td>${v.nationality}</td>
          <td>${v.education}</td>
          <td><span class="badge-course">${v.courses}</span></td>
          <td>
          <button onclick='deleteStd("${v.id}")' class="delete-row" title="delete entry"><i class="fas fa-trash-can"></i></button>
          </td>
        </tr>
`
})
}
fetchData();

const deleteStd = async (key) => {
let confirm = prompt("Are you sure to delete this student?","yes");
if(confirm.toLowerCase() == "yes" || confirm.toLowerCase() == "y" ){
    await firebase.database().ref("students").child(key).remove();
    showToast("Student removed!")
    window.location.reload();
}
}

