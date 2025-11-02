// Countdown
const countdownEl = document.getElementById("countdown");
const examDate = new Date("December 13, 2025 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = examDate - now;
  if (distance < 0) {
    countdownEl.innerHTML = "EXAM STARTED!";
    clearInterval(countdownInterval);
    return;
  }
  const days = Math.floor(distance / (1000*60*60*24));
  const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
  const minutes = Math.floor((distance%(1000*60*60))/(1000*60));
  const seconds = Math.floor((distance%(1000*60))/1000);
  countdownEl.innerHTML = `${days} วัน ${hours} ชม ${minutes} น. ${seconds} วิ`;
}
const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// Edit Mode
const editBtn = document.getElementById("edit-btn");
if(editBtn){
  editBtn.addEventListener("click", () => {
    const title = prompt("แก้ไขหัวข้อประกาศ:", document.getElementById("announcement-title").innerText);
    if(title !== null) document.getElementById("announcement-title").innerText = title;

    const desc = prompt("แก้ไขรายละเอียดประกาศ:", document.getElementById("announcement-desc").innerText);
    if(desc !== null) document.getElementById("announcement-desc").innerText = desc;

    const img = prompt("แก้ไขลิงก์รูปประกาศ:", document.getElementById("announcement-image").src);
    if(img !== null) document.getElementById("announcement-image").src = img;

    const contact = prompt("แก้ไขข้อมูลติดต่อ:", document.getElementById("contact-info").innerText);
    if(contact !== null) document.getElementById("contact-info").innerText = contact;
  });
}

// Load Courses
const coursesContainer = document.getElementById("courses-container");

if(coursesContainer){
  fetch("data.json")
    .then(res => res.json())
    .then(data => {
      data.courses.forEach(course => {
        const box = document.createElement("div");
        box.classList.add("course-box");
        box.innerHTML = `
          <h3>${course.name}</h3>
          <a href="${course.link}" target="_blank">
            <img src="${course.image}" alt="${course.name}" width="200">
          </a>
          <p>${course.description}</p>
          <iframe width="320" height="180" src="${course.video}" frameborder="0" allowfullscreen></iframe>
          <p><a href="${course.document}" target="_blank">เอกสารประกอบ</a></p>
        `;
        coursesContainer.appendChild(box);
      });
    })
    .catch(err => console.error("Error loading data.json:", err));
}

// Load Instructors
const instructorsContainer = document.getElementById("instructors-container");
if(instructorsContainer){
  fetch("data.json")
    .then(res => res.json())
    .then(data => {
      data.instructors.forEach(instr => {
        const box = document.createElement("div");
        box.classList.add("course-box");
        box.innerHTML = `
          <h3>${instr.name}</h3>
          <img src="${instr.image}" alt="${instr.name}" width="100">
          <p>${instr.bio}</p>
        `;
        instructorsContainer.appendChild(box);
      });
    })
    .catch(err => console.error("Error loading data.json:", err));
}
