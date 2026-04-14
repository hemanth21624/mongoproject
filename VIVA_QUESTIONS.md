# Viva Questions: Vehicle Service Tracker

## MongoDB Operations Used

**1. How do you find services where cost is greater than 5000?**
```js
db.services.find({ cost: { $gt: 5000 } })
```

**2. How do you find services with costs between 2000 and 7000?**
```js
db.services.find({ cost: { $gt: 2000, $lt: 7000 } })
```

**3. What is an aggregate query, and why did you use it?**
An aggregate query processes multiple documents and returns a computed result. In this project, I used it to calculate the total spent across all vehicles:
```js
db.services.aggregate([{ $group: { _id: "$vehicleId", totalCost: { $sum: "$cost" } } }])
```
*This provides the data for the Dashboard Expense Graph.*

**4. What is a capped collection?**
A capped collection is a fixed-size collection that automatically overwrites the oldest entries when it reaches maximum capacity. It provides high-throughput insertions.
*I used it to store system logs (`backend/config/db.js`), ensuring the database doesn't grow infinitely with log data.*

**5. How did you implement "Smart Reminders"?**
I query the `services` collection to find which `nextServiceDate` falls within the upcoming week:
```js
db.services.find({
  nextServiceDate: { 
    $lt: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000) 
  }
})
```

## Application Architecture

**1. What stack did you use?**
I used the MERN stack (MongoDB, Express, React, Node.js). 

**2. How does the frontend communicate with the database?**
React uses `axios` to make HTTP requests (GET, POST, PUT, DELETE) to the Express backend. Express handlers (Controllers) use Mongoose functions (like `find()`, `aggregate()`) to execute operations directly on the MongoDB database. The results are sent back as JSON to React.
