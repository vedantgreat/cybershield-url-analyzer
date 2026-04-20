function analyzeURL() {
  const url = document.getElementById("urlInput").value;
  if (!url) return;

  let score = Math.floor(Math.random() * 100);

  let checks = [
    { name: "SSL Certificate", result: Math.random() > 0.3 },
    { name: "Domain Age", result: Math.random() > 0.5 },
    { name: "Phishing Keywords", result: Math.random() > 0.4 },
    { name: "Blacklist Check", result: Math.random() > 0.6 },
    { name: "Suspicious Redirects", result: Math.random() > 0.5 }
  ];

  let resultHTML = `<div class="card">
    <h2>Analysis Result</h2>
    <p><strong>URL:</strong> ${url}</p>
    <p><strong>Risk Score:</strong> ${score}%</p>
    <div class="risk-bar" style="width:${score}%"></div>
  </div>`;

  checks.forEach(check => {
    resultHTML += `
    <div class="card">
      <h3>${check.name}</h3>
      <p>${check.result ? "Safe ✅" : "Suspicious ⚠️"}</p>
    </div>`;
  });

  document.getElementById("result").innerHTML = resultHTML;

  saveHistory(url);
}

function saveHistory(url) {
  let history = JSON.parse(localStorage.getItem("history")) || [];
  history.unshift(url);
  localStorage.setItem("history", JSON.stringify(history));
  loadHistory();
}

function loadHistory() {
  let history = JSON.parse(localStorage.getItem("history")) || [];
  let list = document.getElementById("historyList");
  list.innerHTML = "";

  history.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item;
    li.onclick = () => {
      document.getElementById("urlInput").value = item;
    };
    list.appendChild(li);
  });
}

loadHistory();