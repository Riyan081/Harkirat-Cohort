// import { Client } from "pg";

// const pgClient = new Client(
//   "postgresql://neondb_owner:npg_9FOfuHoJ5Uzw@ep-polished-morning-aeraeeba-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
// );

// async function main(){
//   await pgClient.connect();
//   const response = await pgClient.query("SELECT*FROM users");
//   console.log(response);
// }
// main()

const express = require("express");
const { Client } = require("pg");

const app = express();
app.use(express.json());

const pgClient = new Client(
  "postgresql://neondb_owner:npg_9FOfuHoJ5Uzw@ep-polished-morning-aeraeeba-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

async function connectDb() {
  try {
    await pgClient.connect();
    console.log("Connected to PostgreSQL database");
  } catch (e) {
    console.error("Failed to connect to PostgreSQL database:", e);
  }
}
//@ts-ignore
app.post("/signup", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  const email = req.body.email;

  const city = req.body.city;
  const country = req.body.country;
  const street = req.body.street;
  const pincode = req.body.pincode;

  try {
    const insertQuery = `INSERT INTO users (username,password,email) VALUES ($1, $2, $3) RETURNING id;`;

    const addressQuery = `INSERT INTO address(user_id,city,country,street,pincode) VALUES($1,$2,$3,$4,$5);`;

    await pgClient.query("BEGIN");
    // Insert user data
    const response = await pgClient.query(insertQuery, [
      username,
      password,
      email,
    ]);
    const userId = response.rows[0].id;
    const addressresponse = await pgClient.query(addressQuery, [
      userId,
      city,
      country,
      street,
      pincode,
    ]);
    await pgClient.query("COMMIT");

    res.json({
      message: "User created successfully",
    });
  } catch (e) {
    console.error("Error inserting user:", e);
    res.status(500).json({ error: "Internal server error" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectDb();
});

/*
BEGIN;








COMMIT;

THIS IS CALLED TRANSACTION
IT IS USED TO EXECUTE MULTIPLE QUERIES AS A SINGLE UNIT OF WORK
if one fails the whole transaction is rolled back
This ensures data integrity and consistency in the database.



*/


/*
Joins


select users.id, users.username, users.email, address.city, address.country, address.street, address.pincode 
from users
join address on users.id = address.user_id
WHERE users.id = 1;

Inner Join - default join type, returns rows when there is a match in both tables
return rows when we have atleaast ome math in the both table 




Left Join
return all rows from the left table and matched rows from the right table
If there is no match, NULL values are returned for columns from the right table

Select users.id, users.username, users.email, address.city, address.country, address.street, address.pincode
from users
left join address on users.id = address.user_id
WHERE users.id = 1;





Right Join
 return all rows from the right table and matched rows from the left table
If there is no match, NULL values are returned for columns from the left table
Select users.id, users.username, users.email, address.city, address.country, address.street, address.pincode
from users
right join address on users.id = address.user_id
WHERE users.id = 1;



Full Join
return all rows when there is a match in either left or right table
If there is no match, NULL values are returned for columns from the table that does not have a match
Select users.id, users.username, users.email, address.city, address.country, address.street,
address.pincode
from users
full join address on users.id = address.user_id





*/


//@ts-ignore
app.get("/metadata", async (req, res) => {

    const id = req.query.id;
    const query = `SELECT users.id, users.username, users.email, address.city, address.country, address.street, address.pincode
    FROM users 
   FULL JOIN address ON users.id = address.user_id 
    WHERE users.id = $1;`;
 
    const response = await pgClient.query(query,[id]);
    res.json({
     response:  response.rows
    })



});

