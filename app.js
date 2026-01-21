// // // const express = require("express");//installed express for running backend api and all
// // // const app = express();//This app variable is our server. We can use it to define routes, middleware, and start listening for requests.
// // // const PORT = 3000;

// // // app.use(express.json())
// // // app.get("/", (req, res) => {//create a get route req means client requiremnet and res is what response we send them
// // //  res.send("Hello this is my first backend setup");
// // // });
// // // app.post("/user", (req, res) => {
// // //   const userData = req.body;
// // //   res.send({
// // //     message: "User data received",
// // //     data: userData
// // //   });
// // // });
// // // app.listen(PORT, () => {
// // //   console.log(`Server running on port ${PORT}`);
// // // });

// const express = require("express");
// const app = express();
// const PORT = 3000;

// app.use(express.json());

// let users = [];
// let idCounter = 1;

// // POST
// app.post("/users", (req, res) => {
//   const user = {
//     id: idCounter++,
//     name: req.body.name,
//     tech: req.body.tech
//   };

//   users.push(user);

//   res.json({
//     message: "User added",
//     data: user
//   });
// });

// // GET → get all users
// app.get("/users", (req, res) => {
//   res.json(users);
// });

// // PUT → update user
// app.put("/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const user = users.find(u => u.id === id);

//   if (!user) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   user.name = req.body.name || user.name;
//   user.tech = req.body.tech || user.tech;

//   res.json({
//     message: "User updated",
//     data: user
//   });
// });

// // DELETE → delete user
// app.delete("/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const index = users.findIndex(u => u.id === id);

//   if (index === -1) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   const deletedUser = users.splice(index, 1);

//   res.json({
//     message: "User deleted",
//     data: deletedUser[0]
//   });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
const express = require("express");
const app = express();
const cors =require("cors");
const PORT = 3000;

app.use(express.json());
app.use(cors());
const userRoutes = require("./routes/userRoutes");
app.use("/users", userRoutes); // Mount routes

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

