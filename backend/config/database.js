const mongoose = require('mongoose');


exports.connect = () => {
  mongoose.connect("mongodb://localhost:27017/", {
    dbName:"Blog"
  })
    .then(() => console.log('Your application successfully connected to the database.'))
    .catch((err) => {
      console.log(err);
      console.log('Your application failed to connect to the database.');
      process.exit(1);
    })
}