const express = require("express");
const router = express.Router();

//import contoller
const {createTodo} = require("../controllers/createTodo");

//define api aoutes 

router.post("/createTodo", CreateTodo);


module.exports = router;