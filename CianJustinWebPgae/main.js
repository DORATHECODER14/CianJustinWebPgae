const infoList = [
  { label: "Name", value: "Cian Justin Eleydo Cabaruan" },
  { label: "Hobbies", value: "Coding, Eating, Gaming, etc." },
  { label: "Occupation", value: "Student" },
  { label: "Phone", value: "Sorry can't say :(" },
  { label: "Email", value: "cabaruan@example.com" },
  { label: "Age", value: "17" },
  { label: "Address", value: "Sorry can't say :(" },
  { label: "Date of Birth", value: "December 15, 2007" },
  { label: "Nickname", value: "CJ" },
];

let currentIndex = 0;

function showInfo(index) {
  const infoListContainer = document.getElementById("info-list");
  infoListContainer.innerHTML = `
      <li>
        <strong>${infoList[index].label}:</strong>
        <span>${infoList[index].value}</span>
      </li>
    `;
}

document.getElementById("next-btn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % infoList.length;
  showInfo(currentIndex);
});

// Initial display
showInfo(currentIndex);
