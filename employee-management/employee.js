const mysql = require("mysql2/promise");

async function main() {
    // 1. Connect to MySQL
    const connection = await mysql.createConnection({
        host: "localhost",
        user: "root",      
        password: "root",  
        database: "employeeDB",
        port: 3632

    });
    console.log(" Connected to MySQL");

    // 2. Insert Employee
    const [insertResult] = await connection.execute(
        "INSERT INTO employees (name, email, department) VALUES (?, ?, ?)",
        ["Alice", "alice@example.com", "HR"]
    );
    console.log(" Employee Added:", insertResult.insertId);

    // 3. Fetch All Employees
    const [rows] = await connection.execute("SELECT * FROM employees");
    console.log(" All Employees:", rows);

    // 4. Update Employee
    await connection.execute(
        "UPDATE employees SET department = ? WHERE email = ?",
        ["Finance", "alice@example.com"]
    );
    console.log(" Employee Updated");

    // 5. Delete Employee
    await connection.execute(
        "DELETE FROM employees WHERE email = ?",
        ["alice@example.com"]
    );
    console.log(" Employee Deleted");

    // 6. Close Connection
    await connection.end();
}

main().catch(err => console.error(err));
