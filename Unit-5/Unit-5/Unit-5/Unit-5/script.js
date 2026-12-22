fetch("student.json")
    .then(response => response.json())
    .then(data => {
        console.log("Loaded student portfolio data:", data.name, data.erp);
    })
    .catch(() => {
        console.log("Portfolio loaded directly.");
    });
