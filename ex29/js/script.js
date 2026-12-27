const records = [
  { name: "Nguyễn Văn An", className: "64KTPM1", average: 8.6 },
  { name: "Trần Thị Bình", className: "64KTPM1", average: 7.9 },
  { name: "Lê Hoàng Cường", className: "64KTPM2", average: 6.5 },
  { name: "Phạm Minh Dũng", className: "64KTPM2", average: 4.2 },
  { name: "Hoàng Thu Hà", className: "64CNTT1", average: 9.1 },
  { name: "Ngô Bảo Long", className: "64KTPM1", average: 7.6 },
  { name: "Vũ Minh Anh", className: "64CNTT1", average: 8.2 },
  { name: "Đỗ Quang Huy", className: "64KTPM2", average: 5.8 },
  { name: "Bùi Ngọc Lan", className: "64HTTT1", average: 9.3 },
  { name: "Phan Đức Minh", className: "64KTPM1", average: 6.9 },
  { name: "Đặng Thu Trang", className: "64KTPM2", average: 7.2 },
  { name: "Mai Quốc Việt", className: "64CNTT1", average: 8.0 },
  { name: "Đinh Hải Yến", className: "64HTTT1", average: 9.0 },
  { name: "Trịnh Gia Bảo", className: "64KTPM1", average: 4.8 },
  { name: "Võ Khánh Linh", className: "64CNTT1", average: 7.7 },
];

const rowsPerPage = 5;
const tableBody = document.querySelector("#students");
const pagination = document.querySelector("#pages");
let currentPage = 1;

function createCell(value) {
  const cell = document.createElement("td");
  cell.textContent = value;
  return cell;
}

function createStudentRow(student, index) {
  const row = document.createElement("tr");
  const studentNumber = index + 1;
  const studentCode = `2251172${String(studentNumber).padStart(3, "0")}`;

  row.append(
    createCell(studentNumber),
    createCell(studentCode),
    createCell(student.name),
    createCell(student.className),
    createCell(student.average.toFixed(1)),
  );

  const statusCell = document.createElement("td");
  const badge = document.createElement("span");
  const passed = student.average >= 5;
  badge.className = `status${passed ? "" : " warn"}`;
  badge.textContent = passed ? "Đạt" : "Thi lại";
  statusCell.append(badge);
  row.append(statusCell);

  return row;
}

function addPageButton(label, page, disabled = false) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.disabled = disabled;
  button.classList.toggle("active", page === currentPage && label === String(page));

  if (page === currentPage && label === String(page)) {
    button.setAttribute("aria-current", "page");
  }

  button.addEventListener("click", () => {
    currentPage = page;
    renderTable();
  });

  item.append(button);
  pagination.append(item);
}

function renderPagination(pageCount) {
  pagination.replaceChildren();
  addPageButton("Trước", Math.max(1, currentPage - 1), currentPage === 1);

  for (let page = 1; page <= pageCount; page += 1) {
    addPageButton(String(page), page);
  }

  addPageButton("Sau", Math.min(pageCount, currentPage + 1), currentPage === pageCount);
}

function renderTable() {
  const pageCount = Math.ceil(records.length / rowsPerPage);
  const start = (currentPage - 1) * rowsPerPage;
  const visibleRecords = records.slice(start, start + rowsPerPage);

  tableBody.replaceChildren(
    ...visibleRecords.map((student, index) => createStudentRow(student, start + index)),
  );
  renderPagination(pageCount);
}

renderTable();
