const express = require('express'); 
const app = express();


app.get('/', (req, res) => {
  res.json(
    [
        {
            id:1,
            employee_name: "John Doe",
            employee_salary: 600000,
            employee_age: 30,
        },

         {
            id:2,
            employee_name: "siddhi",
            employee_salary: 60000,
            employee_age: 21,
        },

         {
            id:3,
            employee_name: "ash",
            employee_salary: 70000,
            employee_age: 22,
        },

         {
            id:4,
            employee_name: "asidhi",
            employee_salary: 70000,
            employee_age: 30,
        },

        {
            id:5,
            employee_name: "asiddhi",
            employee_salary: 700000,
            employee_age: 30,
        },
    ]
  )
})

app.listen(4000, () => {
  console.log('app is running on port 4000');
})