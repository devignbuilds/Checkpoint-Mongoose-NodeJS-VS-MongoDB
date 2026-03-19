// server.js
require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/person");

async function main() {
  try {
    // -----------------------------
    // 1. Connect to MongoDB
    // -----------------------------
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // -----------------------------
    // 2. Create and Save a Single Person
    // -----------------------------
    const person = new Person({
      name: "John Doe",
      age: 25,
      favoriteFoods: ["pizza", "pasta"],
    });
    const savedPerson = await person.save();
    console.log("Saved person:", savedPerson);

    // -----------------------------
    // 3. Create Many People
    // -----------------------------
    const arrayOfPeople = [
      { name: "Mary", age: 30, favoriteFoods: ["burrito", "salad"] },
      { name: "Alex", age: 20, favoriteFoods: ["burger", "fries"] },
      { name: "Mary", age: 25, favoriteFoods: ["pizza"] },
    ];
    const createdPeople = await Person.create(arrayOfPeople);
    console.log("Created people:", createdPeople);

    // -----------------------------
    // 4. Find People by Name
    // -----------------------------
    const peopleNamedMary = await Person.find({ name: "Mary" });
    console.log("People named Mary:", peopleNamedMary);

    // -----------------------------
    // 5. Find One Person by Favorite Food
    // -----------------------------
    const personWhoLikesBurrito = await Person.findOne({
      favoriteFoods: "burrito",
    });
    console.log("Person who likes burrito:", personWhoLikesBurrito);

    // -----------------------------
    // 6. Find Person by ID
    // -----------------------------
    const personId = savedPerson._id; // use the _id of John Doe
    const personById = await Person.findById(personId);
    console.log("Found person by ID:", personById);

    // -----------------------------
    // 7. Classic Update (Find, Edit, Save)
    // -----------------------------
    const personToUpdate = await Person.findById(personId);
    personToUpdate.favoriteFoods.push("hamburger");
    const updatedPerson = await personToUpdate.save();
    console.log("Updated person:", updatedPerson);

    // -----------------------------
    // 8. Find One and Update
    // -----------------------------
    const updatedAlex = await Person.findOneAndUpdate(
      { name: "Alex" },
      { age: 20 },
      { returnDocument: "after" }, // returns updated doc
    );
    console.log("Updated using findOneAndUpdate:", updatedAlex);

    // -----------------------------
    // 9. Delete One Person by ID
    // -----------------------------
    const removedPerson = await Person.findByIdAndDelete(personId);
    console.log("Removed person:", removedPerson);

    // -----------------------------
    // 10. Delete Many People by Name
    // -----------------------------
    const deleteResult = await Person.deleteMany({ name: "Mary" });
    console.log("Deleted people named Mary:", deleteResult);

    // -----------------------------
    // 11. Chain Search Query Helpers
    // -----------------------------
    const chainResults = await Person.find({ favoriteFoods: "burrito" })
      .sort({ name: 1 })
      .limit(2)
      .select({ age: 0 }); // hide age
    console.log("Chained query results:", chainResults);

    // -----------------------------
    // 12. Disconnect when done
    // -----------------------------
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (err) {
    console.error(err);
  }
}

main();
