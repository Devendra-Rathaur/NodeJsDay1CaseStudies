const mongoose = require("mongoose");

// 1. Connect to MongoDB
async function connectDB() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/bookstoreDB", {
            useNewUrlParser: true,
            useUnifiedTopology: true,


        });
        console.log("MongoDB connected!");
    } catch (err) {
        console.error(" MongoDB connection error:", err);
    }
}

// 2. Define Schema
const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    price: Number,
}, { timestamps: true });

const Book = mongoose.model("Book", bookSchema);

// 3. CRUD Operations
async function runCRUD() {
    // Create (Add Book)
    const book1 = new Book({ title: "Node.js Basics", author: "John Doe", price: 299 });
    await book1.save();
    console.log("Book Added:", book1);

    // Read (List all books)
    const books = await Book.find();
    console.log("All Books:", books);

    // Read (Find by title)
    const bookFound = await Book.findOne({ title: "Node.js Basics" });
    console.log(" Book Found:", bookFound);

    // Update (Price update)
    const updatedBook = await Book.findOneAndUpdate(
        { title: "Node.js Basics" },
        { price: 350 },
        { new: true }
    );
    console.log(" Book Updated:", updatedBook);
}

(async () => {
    await connectDB();
    await runCRUD();
    mongoose.connection.close(); // Close DB connection
})();
