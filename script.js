const tableBody = document.getElementById("tableBody");


axios.get("https://jsonplaceholder.typicode.com/users")
  .then(response => {
    const users = response.data;

    users.forEach(user => {
      const row = `
        <tr>
          <td>${user.id}</td>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>${user.phone}</td>
          <td>${user.company.name}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  })
  .catch(error => {
    console.log("Error:", error);
    tableBody.innerHTML = "<tr><td colspan='5'>Failed to load data</td></tr>";
  });