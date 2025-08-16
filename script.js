//nav-date
const currentDate = document.getElementById("nav-date");
function update() {
  currentDate.textContent = new Date().toLocaleString();
}
setInterval(update, 1000);

//dom
const searchInput = document.getElementById("searchInput");
const loadBtn = document.getElementById("loadbtn");
const newsList = document.getElementById("newsList");

// Biến lưu trữ dữ liệu news đã fetch về
let allNews = [];

// Hàm fetch dữ liệu từ API
async function fetchNews() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();

    // Lưu vào biến toàn cục

    allNews = data;

    // Render ra giao diện
    renderNews(allNews);
  } catch (error) {
    console.error("Error fetching news:", error);
    newsList.innerHTML = "<li>Không thể tải dữ liệu</li>";
  }
}

// Hàm render tin tức ra màn hình
function renderNews(newsArray) {
  // Xóa danh sách cũ
  newsList.innerHTML = "";

  if (newsArray.length === 0) {
    newsList.innerHTML = "<li>Không có kết quả phù hợp</li>";
    return;
  }

  // Lặp qua mảng tin tức

  newsArray.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
        <h3>${item.title}</h3>
        <p>${item.body}</p>
        <a href="#" target="_blank">Xem chi tiết</a>
        `;

    newsList.appendChild(li);
  });
}

// Sự kiện click nút Load News
loadBtn.addEventListener("click", fetchNews);

// Sự kiện search
searchInput.addEventListener("input", function () {
  const searchTerm = this.value.trim().toLowerCase();

  // Lọc theo title hoặc body
  const filtered = allNews.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm) ||
      item.body.toLowerCase().includes(searchTerm)
  );

  renderNews(filtered);
});
