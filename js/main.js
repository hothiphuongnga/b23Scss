const toggleBtn = document.getElementById("toggleSetting");
const settingWrapper = document.querySelector(".setting");

toggleBtn.addEventListener("click", () => {
  settingWrapper.classList.toggle("active");
  // có thể dùng toggle để thêm hoặc xóa class active, nếu có class active thì sẽ xóa đi, nếu không có class active thì sẽ thêm vào
});


const modeToggle = document.getElementById("modeToggle");
modeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark")
})
document.querySelectorAll(".item").forEach((item) => {
  item.style.animationPlayState = "running";
})




// ẩn menu

document.querySelector(".fa-bars").addEventListener("click", (e) => {
  e.target.classList.toggle("active");
  document.querySelector(".menu").classList.toggle("active");
  
})

// const items = document.querySelectorAll(".item");

// const observer = new IntersectionObserver((entries) => {
//   entries.forEach((entry) => {
//     if (entry.isIntersecting) {
//       entry.target.style.animationPlayState = "running";
//       observer.unobserve(entry.target); // chạy 1 lần rồi thôi
//     }
//   });
// }, {
//   threshold: 0.2 // hiện 20% phần tử thì bắt đầu chạy
// });

// items.forEach((item) => observer.observe(item));