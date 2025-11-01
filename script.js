

let submitBtn = document.getElementById("submitBtn");
let reviewsList = document.getElementById("reviewsList");

// Trimite review
function addReview() {
  let user = document.getElementById("userName").value.trim();
  let text = document.getElementById("reviewText").value.trim();

  if(user === "" || text === "") {
    alert("Completează toate câmpurile!");
    return;
  }

  db.collection("reviews").add({
    user: user,
    text: text,
    date: new Date()
  });

  document.getElementById("userName").value = "";
  document.getElementById("reviewText").value = "";
}

// Ascultare live: afisează toate review-urile
db.collection("reviews").orderBy("date").onSnapshot(snapshot => {
  reviewsList.innerHTML = "";
  snapshot.forEach(doc => {
    let data = doc.data();
    let div = document.createElement("div");
    div.className = "review";
    div.innerHTML = `<strong>${data.user}</strong>:<br>${data.text}`;
    reviewsList.appendChild(div);
  });
});

// Event listener pentru buton
submitBtn.addEventListener("click", addReview);
