const fs =require("fs")
const zlib = require("zlib");
const readStream = fs.createReadStream("./data1.txt");
const writeStream = fs.createWriteStream("./data2.txt");
const gzip = zlib.createGzip();
const http = require('http');
const port = 3000;


const readableStream = fs.createReadStream("./data1.txt", {
  encoding: "utf8",
  highWaterMark: 64 
});
readableStream.on("data", (chunk) => {
  console.log(chunk);
});
readableStream.on("end", () => {
  console.log("end read ");
});

////////////////////////////////first qu ///////////////////////////////////////////////
readStream.pipe(writeStream);

writeStream.on("finish", () => {
  console.log("File copied using streams");
});
//////////////////////////////second ques ////////////////////////////////////////////////
readStream.pipe(gzip).pipe(writeStream);

writeStream.on("finish", () => {
  console.log("File has been compressed successfully");
});
//////////////////////////////third ques ////////////////////////////////////////////////
//////////////////////////////second  part ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

 const users=[

{
    name:"John",email:"john@example.com",password:"john123",age:30
},
{
    name:"Jane",email:"jane@example.com",password:"jane123",age:25
},  {
    name:"Bob",email:"bob@example.com",password:"bob123",age:35
}
]

const server = http.createServer((req, res) => {
  const { method, url } = req;


  if (method === 'POST' && url === '/user') {
    let body = '';
    req.on('data', chunk => body += chunk);
    return req.on('end', () => {
      try {
        const { name, age, email } = JSON.parse(body);
        const users = readUsers();

        if (users.find(u => u.email === email)) {
          res.writeHead(409, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ message: 'Email already exists.' }));
        }

        const id = users.length > 0 ? users[users.length - 1].id + 1 : 1;
        users.push({ id, name, age, email });
        writeUsers(users);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ message: 'User added successfully.' }));

      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ message: 'Invalid JSON' }));
      }
    });
  }
////////////////////////////////////////////////////////////////////////////////////first ques ////////////////////////////////////////////////////////
  if (method === 'PATCH' && url.startsWith('/user/')) {
    const id = parseInt(url.split('/')[2]);
    let body = '';
    req.on('data', chunk => body += chunk);

    return req.on('end', () => {
      try {
        const updates = JSON.parse(body);
        const users = readUsers();
        const user = users.find(u => u.id === id);

        if (!user) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ message: 'User ID not found.' }));
        }

        if (updates.name) user.name = updates.name;
        if (updates.age) user.age = updates.age;
        if (updates.email) user.email = updates.email;

        writeUsers(users);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ message: 'User updated successfully.' }));

      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ message: 'Invalid JSON' }));
      }
    });
  }
////////////////////////////////////////////////////////////////////////////////////second ques ////////////////////////////////////////////////////////

  if (method === 'DELETE' && url.startsWith('/user/')) {
    const id = parseInt(url.split('/')[2]);
    const users = readUsers();
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ message: 'User ID not found.' }));
    }

    users.splice(index, 1);
    writeUsers(users);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ message: 'User deleted successfully.' }));
  }
////////////////////////////////////////////////////////////////////////////////////third  ques ////////////////////////////////////////////////////////

  if (method === 'GET' && url === '/user') {
    const users = readUsers();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(users));
  }

  if (method === 'GET' && url.startsWith('/user/')) {
    const id = parseInt(url.split('/')[2]);
    const users = readUsers();
    const user = users.find(u => u.id === id);

    if (!user) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ message: 'User not found.' }));
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(user));
  }
  ////////////////////////////////////////////////////////////////////////////////////forth  ques ////////////////////////////////////////////////////////



  res.writeHead(404, { 'Content-Type': 'application/json' });
  return res.end(JSON.stringify({ message: '404 Page Not Found' }));
});

server.listen(port, () => console.log(`Server running on port ${port}`));
  ////////////////////////////////////////////////////////////////////////////////////fifth  ques ////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////part  threee //////////////////////////////////////////////////////////////////////////////////////////////////////
//  Create a new user (POST /user)

// If you want to add a new person to the users list, you send their info like name, age, and email. Before adding, we check if the email already exists so there are no duplicates.

// If the email exists: we return a message saying "Email already exists."

// If the email is new: we add the user and return "User added successfully."



  ////////////////////////////////////////////////////////////////////////////////////first  ques ////////////////////////////////////////////////////////

//  Update user data (PATCH /user/:id)

// If you want to change something about an existing user, like their name, age, or email, you use the user’s ID.

// If the user exists: we update the fields you sent and return "User updated successfully."

// If the user doesn’t exist: we return "User ID not found."

  ////////////////////////////////////////////////////////////////////////////////////second  ques ////////////////////////////////////////////////////////


// Delete a user (DELETE /user/:id)

// If you want to remove a user from the list, you also use the ID.

// If the user exists: we delete them and return "User deleted successfully."

// If the user doesn’t exist: we return "User ID not found."


  ////////////////////////////////////////////////////////////////////////////////////third  ques ////////////////////////////////////////////////////////


//  Get all users (GET /user)

// If you want to see all users in the system, we read the JSON file and return the complete list.
  ////////////////////////////////////////////////////////////////////////////////////forth  ques ////////////////////////////////////////////////////////


// Get a user by ID (GET /user/:id)

// If you want to see info for a specific user, we use their ID and search for them:

// If the user exists: we return all their details.

// If the user doesn’t exist: we return "User not found."

// In short:
// All these actions work on a JSON file storing the users. You can:

// Add a new user

// Update user info

// Delete a user

// See all users

// See a specific user

// Every action gives a clear message whether it succeeded or not.
  ////////////////////////////////////////////////////////////////////////////////////fifth  ques ////////////////////////////////////////////////////////
