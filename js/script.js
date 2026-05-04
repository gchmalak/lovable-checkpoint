const loves = [
  { emoji: "💻", label: "Building websites" },
  { emoji: "📚", label: "Reading" },
  { emoji: "🎬", label: "Watching movies" },
  { emoji: "✈️", label: "Traveling" },
];

const list = document.getElementById("loves");
for (const item of loves) {
  const li = document.createElement("li");
  li.innerHTML = `<span class="emoji">${item.emoji}</span><span>${item.label}</span>`;
  list.appendChild(li);
}
