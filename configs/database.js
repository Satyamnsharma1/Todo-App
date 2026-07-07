// const mongoose = require("mongoose");

// require("dotenv").config();

// const dbConnect = () => {
//     mongoose
//         .connect(process.env.DATABASE_URL, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         })
//         .then(() => console.log("Database Connected Successfully"))
//         .catch((error) => {
//             console.log("Database connection failed");
//             console.error(error.message);
//             process.exit(1);
//         });
// };

// module.exports = dbConnect;

const mongoose = require("mongoose")

require("detenv").config();

const dbConnnect = () => {
    mongoose.connect(process.env.DATABASE_URL, {
        useNewUrlParser:true,
        useUnifiedTopology:true,
    })
    .then(() => console.log("DB ka connection successful"))
    .catch( (error) => {
        console.log("Issue in DB Connection");
        console.error(error.message);
        process.exit(1);
    });
}

module.exports = dbConnnect;

