# Sunday Backend — Teacher Assistant Interview

Faizi, ye Sunday wala chunk hai: Node + Express + MongoDB. Har sawal mein matlab, misal, aur interview mein bolne wali line hai. Ratta nahi, samajh kar apne alfaaz mein bolna hai.

## 1. Node.js kya hai?
Node browser ke bahar JavaScript chalane ka runtime hai. Is ki wajah se hum JavaScript se server bana sakte hain. Node single-threaded hai lekin non-blocking I/O ki wajah se ek waqt mein bohat si requests handle kar leta hai — database ya file ka intezaar karte hue dusri request par kaam kar sakta hai.

**Interview line:** "Node.js is a JavaScript runtime for the server. It is single-threaded but non-blocking, so it handles many requests efficiently."

## 2. Express kya hai?
Express Node ka web framework hai. Bina Express ke routing, request parsing aur response bhejna sab haath se likhna padta. Express ye kaam asaan kar deta hai.

```js
app.get("/users", (req, res) => {
  res.json({ message: "Users list" });
});
```

**Interview line:** "Express is a minimal Node framework that makes routing and handling requests and responses easy."

## 3. Middleware kya hota hai?
Middleware woh function hai jo request aur response ke darmiyan chalta hai. `next()` bulaye to request aage jaati hai, warna wahi ruk jaati hai. Misal: `express.json()` body ko parhta hai, auth middleware token check karta hai, CORS middleware dusri origin ko ijazat deta hai.

```js
app.use(express.json()); // har request se pehle body parse karo
```

**Interview line:** "Middleware runs between the request and the response. It can modify the request, check auth, or pass control with next()."

## 4. REST API aur HTTP methods
REST matlab resources ko URL se represent karna aur HTTP methods se action batana:
- `GET /users` — list lao
- `POST /users` — naya banao
- `PUT/PATCH /users/:id` — update karo
- `DELETE /users/:id` — delete karo

Status codes bhi yaad rakho: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.

**Interview line:** "In REST, URLs represent resources and HTTP methods represent actions, with status codes showing the result."

## 5. req.params, req.query, req.body — farq
- `req.params` — URL ke andar ki value: `/users/123` mein `123`
- `req.query` — `?` ke baad: `/users?page=2` mein `page`
- `req.body` — POST/PUT ke saath bheja gaya data, jaise form ya JSON

**Interview line:** "Params come from the URL path, query from after the question mark, and body from the data sent with the request."

## 6. MongoDB aur Mongoose
MongoDB NoSQL database hai — data tables ki jagah documents (JSON jaisi shape) mein store hota hai, collections ke andar. Mongoose us ke upar ek layer hai jo schema deta hai, taake data ki shape fix rahe aur validation ho sake.

```js
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
});
const User = mongoose.model("User", userSchema);
```

**Interview line:** "MongoDB stores data as documents. Mongoose adds schemas and validation on top of it."

## 7. CRUD Mongoose mein
```js
await User.create({ name, email });        // Create
await User.find();                          // Read all
await User.findById(id);                    // Read one
await User.findByIdAndUpdate(id, data);     // Update
await User.findByIdAndDelete(id);           // Delete
```
Ye sab async hain, is liye `async/await` aur `try/catch` lazmi hai.

**Interview line:** "Mongoose gives create, find, findById, update and delete methods, all used with async/await."

## 8. Authentication: bcrypt + JWT
Password kabhi plain text store nahi karte. `bcrypt` se hash karke store karte hain. Login par password hash se match ho to server JWT token deta hai. Frontend token bhejta hai, middleware verify karta hai ke user logged in hai.

**Interview line:** "Passwords are hashed with bcrypt. After login the server issues a JWT, and middleware verifies it on protected routes."

## 9. CORS kya hai aur error kyun aata hai?
Browser security ki wajah se frontend (maslan localhost:5173) backend (localhost:5000) ko direct call nahi kar sakta jab tak backend ijazat na de. `cors` middleware ye ijazat deta hai.

```js
app.use(cors());
```

**Interview line:** "CORS is a browser security rule. The cors middleware allows our frontend origin to call the backend."

## 10. Environment variables (.env)
Database URL, JWT secret jaisi cheezein code mein nahi likhte. `.env` file mein rakhte hain aur `process.env` se parhte hain. `.env` kabhi GitHub par push nahi karte.

**Interview line:** "Secrets and config go in .env and are read through process.env, never hardcoded or pushed to GitHub."

## 11. Error handling
Har async route mein `try/catch` lagao. Error aaye to sahi status code ke saath message bhejo, server crash na ho.

```js
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
```

**Interview line:** "I wrap async routes in try/catch and return a proper status code and message instead of crashing."

## 12. Full MERN flow — ye sab se important sawal hai
User React mein button dabata hai → React `fetch`/axios se Express API ko call karta hai → Express route middleware se guzar kar controller mein jaata hai → Mongoose MongoDB se data laata ya save karta hai → Express JSON response bhejta hai → React state update hoti hai aur screen dobara render hoti hai.

**Interview line:** "React sends a request, Express handles it through middleware and routes, Mongoose talks to MongoDB, JSON comes back, and React updates state and re-renders."

## Teacher wala sawal: student ka code kaam nahi kar raha, kya karoge?
Pehle error parho, phir `console.log` se masla isolate karo. Student ko direct code mat do — hint do taake woh khud solve kare. Aur jo khud na aaye, guess mat marna: "Is par mera hands-on kam hai, lekin concept ye hai."

---

### Sunday ka plan
1. Pehle ye 12 sawal parho, phir har jawab apne alfaaz mein bol kar sunao.
2. Phir full MERN flow ek dafa bina dekhe samjhao — ye interview ka sab se wazni sawal hai.
3. Aakhir mein ek mock: JavaScript + React + backend mila kar.

Jo sawal na samajh aaye, wohi yahan poochho — ek ek karke clear karte hain.
