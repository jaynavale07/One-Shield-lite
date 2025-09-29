// Load assets from JSON
if (document.getElementById("asset-table")) {
  fetch("data/assets.json")
    .then(res => res.json())
    .then(data => {
      let tbody = document.querySelector("#asset-table tbody");
      data.forEach(asset => {
        let row = `<tr>
          <td>${asset.id}</td>
          <td>${asset.name}</td>
          <td>${asset.status}</td>
        </tr>`;
        tbody.innerHTML += row;
      });
    });
}

// Example chart (Dashboard Vulnerability Chart)
if (document.getElementById("vulnChart")) {
  let ctx = document.getElementById("vulnChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Low", "Medium", "High", "Critical"],
      datasets: [{
        label: "Vulnerabilities",
        data: [12, 7, 4, 1],
        backgroundColor: ["green", "orange", "red", "darkred"]
      }]
    }
  });
}
