console.log(`JSを読み込みました！`);

const btn = document.getElementById("issueBtn");
const card = document.getElementById("card");
console.log(btn);

btn.addEventListener("click", () => {
  const name = prompt("名前を入力してください");
  if (!name) return;
  const date = new Date().toLocaleString("ja-JP");
  card.innerHTML = `<strong>${name}</strong>さんの参加証<br>発行日時：${date}`;
  card.classList.remove("hidden");
});
