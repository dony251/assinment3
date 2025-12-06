// Part1: Core Modules
//1. Use a readable stream to read a file in chunks and log each chunk.
const fs = require("fs");

// Readable stream
const readable = fs.createReadStream("./big.txt", {
    encoding: "utf8",
    highWaterMark: 64 * 1024 // 64KB chunk size (optional)
});

readable.on("data", (chunk) => {
    console.log("----- New Chunk -----");
    console.log(chunk);
});

readable.on("end", () => {
    console.log("Finished reading file.");
});

readable.on("error", (err) => {
    console.error("Error:", err);
});

// 2. Use readable and writable streams to copy content from one file to another.
// const fs = require("fs");

// const readable = fs.createReadStream("./source.txt");
// const writable = fs.createWriteStream("./dest.txt");

// readable.pipe(writable);

// writable.on("finish", () => {
//     console.log("File copied using streams");
// });

// readable.on("error", console.error);
// writable.on("error", console.error);

// 3. Create a pipeline that reads a file, compresses it, and writes it to another file.
// const fs = require("fs");
// const zlib = require("zlib");
// const { pipeline } = require("stream");

// pipeline(
//     fs.createReadStream("./data.txt"),
//     zlib.createGzip(),
//     fs.createWriteStream("./data.txt.gz"),
//     (err) => {
//         if (err) {
//             console.error("Pipeline failed:", err);
//         } else {
//             console.log("File compressed successfully!");
//         }
//     }
// );

// Part2: Simple CRUD Operations Using HTTP
// const http = require("http");
// const fs = require("fs");

// const PORT = 3000;

// Helper: Read users from JSON file
// function readUsers() {
//     try {
//         const data = fs.readFileSync("./users.json", "utf8");
//         return JSON.parse(data);
//     } catch (err) {
//         return [];
//     }
// }

// Helper: Write users to JSON file
// function writeUsers(users) {
//     fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));
// }

// const server = http.createServer((req, res) => {
//     const urlParts = req.url.split("/");
//     const method = req.method;

    // ------------------------------
    // 1) POST /user  → Add New User
    // ------------------------------
    // if (method === "POST" && req.url === "/user") {
    //     let body = "";

    //     req.on("data", chunk => (body += chunk));

    //     req.on("end", () => {
    //         const newUser = JSON.parse(body);
    //         const users = readUsers();

            // check email exists
            // const exists = users.find(u => u.email === newUser.email);
            // if (exists) {
            //     res.writeHead(400, { "Content-Type": "text/plain" });
            //     return res.end("Email already exists");
            // }

            // assign new ID
    //         newUser.id = Date.now();

    //         users.push(newUser);
    //         writeUsers(users);

    //         res.writeHead(201, { "Content-Type": "text/plain" });
    //         res.end("User added successfully");
    //     });

    //     return;
    // }

    // ---------------------------------------------
    // 2) PATCH /user/:id  → Update user by ID
    // ---------------------------------------------
    // if (method === "PATCH" && urlParts[1] === "user" && urlParts[2]) {
    //     const id = urlParts[2];
    //     let body = "";

    //     req.on("data", chunk => (body += chunk));

    //     req.on("end", () => {
    //         const updates = JSON.parse(body);
    //         const users = readUsers();

    //         const user = users.find(u => u.id == id);

    //         if (!user) {
    //             res.writeHead(404, { "Content-Type": "text/plain" });
    //             return res.end("User not found");
    //         }

    //         if (updates.name) user.name = updates.name;
    //         if (updates.age) user.age = updates.age;
    //         if (updates.email) user.email = updates.email;

    //         writeUsers(users);

    //         res.writeHead(200, { "Content-Type": "text/plain" });
    //         res.end("User updated");
    //     });

    //     return;
    // }

    // ---------------------------------------------
    // 3) DELETE /user/:id  → Delete user
    // ---------------------------------------------
    // if (method === "DELETE" && urlParts[1] === "user" && urlParts[2]) {
    //     const id = urlParts[2];

    //     const users = readUsers();
    //     const updatedUsers = users.filter(u => u.id != id);

    //     if (users.length === updatedUsers.length) {
    //         res.writeHead(404, { "Content-Type": "text/plain" });
    //         return res.end("User not found");
    //     }

    //     writeUsers(updatedUsers);

    //     res.writeHead(200, { "Content-Type": "text/plain" });
    //     res.end("User deleted");

    //     return;
    // }

    // ---------------------------------------------
    // 4) GET /user  → Get all users
    // ---------------------------------------------
    // if (method === "GET" && req.url === "/user") {
    //     const users = readUsers();
    //     res.writeHead(200, { "Content-Type": "application/json" });
    //     return res.end(JSON.stringify(users));
    // }

    // ------------------------------------------------
    // 5) GET /user/:id  → Get user by ID
    // ------------------------------------------------
    // if (method === "GET" && urlParts[1] === "user" && urlParts[2]) {
    //     const id = urlParts[2];
    //     const users = readUsers();

    //     const user = users.find(u => u.id == id);

    //     if (!user) {
    //         res.writeHead(404, { "Content-Type": "text/plain" });
    //         return res.end("User not found");
    //     }

    //     res.writeHead(200, { "Content-Type": "application/json" });
    //     return res.end(JSON.stringify(user));
    // }

    // ---------------------------------------------
    // Default: Route Not Found
    // ---------------------------------------------
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("Route not found");
// });

// server.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });



// Part3: Node Internals (3 Grades):
// 1. What is the Node.js Event Loop? 
// الـ Event Loop هو اللي بيخلّي Node.js تقدر تنفّذ كود Asynchronous من غير ما توقف البرنامج.
// هو المسؤول عن:
// تنفيذ callbacks
// إدارة الـ timers
// تشغيل عمليات الـ IO

// 2. What is Libuv and What Role Does It Play in Node.js? 
// مكتبة c++ بتتعامل مع:
// Thread Pool
// File system
// Network
// Event loop
// وهي أساس الـ async في Node.

// 3. How Does Node.js Handle Asynchronous Operations Under the Hood? 
// -الكود يروح للـ Call Stack
// العمليات async تروح للـ Libuv==1
// العمليات async تروح للـ Libuv==2
// لما تخلص، ترجع للـ Callback Queu==3
//  الـ Event Loop يشوف هل الـ Stack فاضي؟
// لو فاضي → يدخل الكولباك==4

// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? 
// Call Stack	بيشغّل الكود سطر بسطر
// Event Queue	طابور الكولباكس اللي خلصت وبتستنى التنفيذ
// Event Loop	اللي بينقل الكولباك من الكيو للستاك

// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? 
// مجموعة (افتراضي 4) threads من Libuv
// بتعمل:
// file system operations
// hashing
// compression

// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? 
// Blocking: يوقف البرنامج لحد ما العملية تخلص
// Non-Blocking: يروح العملية لـ Libuv ويكمّل شغل
// لهذا Node سريع.


