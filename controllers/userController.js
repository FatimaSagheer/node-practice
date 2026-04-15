const User = require("../models/User");

exports.createUser = async (req, res) => {
  try {
    // 🔹 Destructuring request body
    // WHY: Cleaner and easier to use variables instead of req.body.name, req.body.email repeatedly
    const { name, email, age } = req.body;

    // 🔴 1. VALIDATION (VERY IMPORTANT IN REAL APPS)

    // WHY: We check required fields before saving to database
    // IF NOT USED:
    // - MongoDB may store incomplete/invalid data
    // - your app can break later when expecting name/email
    // - frontend may show empty or broken UI
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required"
      });
    }

    // 🔹 2. CREATE USER IN DATABASE

    // WHY: This actually saves data into MongoDB using Mongoose schema rules
    // IF NOT USING await:
    // - response may return before data is saved
    // - you might send incomplete/undefined result to frontend
    // - race conditions can happen
    const user = await User.create({
      name,
      email,

      // 🔹 Default value handling
      // WHY: Ensures age always has a value
      // IF NOT USED:
      // - age becomes undefined in DB
      // - frontend may crash if it expects a number
      age: age || 18
    });

    // 🔹 3. SUCCESS RESPONSE

    // WHY: Always send structured response to frontend
    // IF NOT USED:
    // - frontend won’t know if operation succeeded
    // - hard to debug API issues
    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user
    });

  } catch (error) {

    // 🔴 ERROR HANDLING (CRITICAL)

    // WHY: Prevent server crash when something goes wrong
    // IF NOT USED:
    // - server may crash
    // - frontend gets no response
    // - debugging becomes very hard
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// READ
exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// UPDATE
exports.updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
};

// DELETE
exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find(); // 👈 fetch all documents

    res.status(200).json({
      message: "Users fetched successfully",
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching users",
      error: error.message
    });
  }
};
// ✔ exports → makes it usable in routes
// ✔ async → because DB operations take time
exports.createUser =  (async (req,res)=>{

// ✔ DB fail
// ✔ invalid data
// ✔ server error

try{
// User sent data → I need to extract it
// ✔ req.body = incoming data
  const { name, email, age } = req.body

// 👉 “Check required fields before saving”
// ✔ Prevent bad data
// ✔ Protect DB

  if (!name || !email) {
    return res.status(400).json({
  message: "Name and Email required"

// 👉 “Stop execution if invalid”
// ✔ 400 = client error
// ✔ return = stops function

});
// 👉 “Now data is valid → save it”
// ✔ await = wait for DB
// ✔ returns saved user

  }

  const user = await User.create({ name, email, age });

res.status(201).json({
  message: "User created",
  data: user
});
// ✔ 201 = created
// ✔ send created user

}catch{

  res.status(500).json({
  message: error.message
});

// ✔ 500 = server error
// ✔ send error message
}

})

    // 1. get data
    // 2. validate
    // 3. database action
    // 4. success response
    // 5. error handling

exports.getUsers =  (async (req,res)=>{

  try{
const filter = {};

    if (req.query.age) {
      filter.age = req.query.age;
    }

    if (req.query.name) {
      filter.name = req.query.name;
    }

    const users = await User.find(filter)

    res.status(200).json({
      message: "Users fetched successfully",
      data: users
    });
  }catch{
    res.status(500).json({
      message: error.message
    });

  }

})

exports.getUserByID =  (async (req,res)=>{
const id = req.params.id

const user = await User.findById(id)
res.status(200).json({
  message : "User find Successfully",
  data:user

})

res.status(404).json({
message:error.message

})

})