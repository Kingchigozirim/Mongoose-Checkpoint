// Load environment variables from .env file
require('dotenv').config();
const mongoose = require('mongoose');

// Connect to MongoDB using the URI stored in the private .env file
const uri = process.env.MONGO_URI;
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });

// Define the Person schema with required name, age, and favoriteFoods array
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

// Create the Person model
const Person = mongoose.model('Person', personSchema);

// Create and save a single person document
function createAndSavePerson(done) {
  const janeDoe = new Person({
    name: 'Jane Doe',
    age: 28,
    favoriteFoods: ['pizza', 'salad', 'sushi']
  });

  janeDoe.save(function(err, data) {
    if (err) return done(err);
    return done(null, data);
  });
}

// Create many Person records using Model.create()
function createManyPeople(arrayOfPeople, done) {
  Person.create(arrayOfPeople, function(err, people) {
    if (err) return done(err);
    return done(null, people);
  });
}

// Find all people by name using Model.find()
function findPeopleByName(personName, done) {
  Person.find({ name: personName }, function(err, people) {
    if (err) return done(err);
    return done(null, people);
  });
}

// Find one person by favorite food using Model.findOne()
function findOneByFood(food, done) {
  Person.findOne({ favoriteFoods: food }, function(err, person) {
    if (err) return done(err);
    return done(null, person);
  });
}

// Find a person by _id using Model.findById()
function findPersonById(personId, done) {
  Person.findById(personId, function(err, person) {
    if (err) return done(err);
    return done(null, person);
  });
}

// Find a person by _id, add hamburger to favoriteFoods, then save
function findEditThenSave(personId, done) {
  const foodToAdd = 'hamburger';

  Person.findById(personId, function(err, person) {
    if (err) return done(err);
    if (!person) return done(new Error('Person not found'));

    person.favoriteFoods.push(foodToAdd);
    person.save(function(err, updatedPerson) {
      if (err) return done(err);
      return done(null, updatedPerson);
    });
  });
}

// Find one person by name and update their age to 20
function findAndUpdate(personName, done) {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    function(err, updatedPerson) {
      if (err) return done(err);
      return done(null, updatedPerson);
    }
  );
}

// Delete one person by _id using Model.findByIdAndRemove()
function removeById(personId, done) {
  Person.findByIdAndRemove(personId, function(err, removedPerson) {
    if (err) return done(err);
    return done(null, removedPerson);
  });
}

// Delete all people named Mary using Model.remove()
function removeManyPeople(done) {
  Person.remove({ name: 'Mary' }, function(err, result) {
    if (err) return done(err);
    return done(null, result);
  });
}

// Chain search query helpers to find burrito lovers, sort, limit, and hide age
function queryChain(done) {
  Person.find({ favoriteFoods: 'burritos' })
    .sort({ name: 1 })
    .limit(2)
    .select('-age')
    .exec(function(err, people) {
      if (err) return done(err);
      return done(null, people);
    });
}

// Export functions for testing or external use
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};

// If this file is run directly, print a confirmation message once connected
if (require.main === module) {
  mongoose.connection.on('connected', function() {
    console.log('Mongoose connected successfully.');
  });
  mongoose.connection.on('error', function(err) {
    console.error('Mongoose connection error:', err);
  });
}
