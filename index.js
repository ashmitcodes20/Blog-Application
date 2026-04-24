const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let posts = [];
let id = 1;

// Home Page - Show all posts
app.get("/", (req, res) => {
    res.render("index", { posts });
});

// Create Post
app.post("/create", (req, res) => {
    const { title, content } = req.body;

    posts.push({
        id: id++,
        title,
        content
    });

    res.redirect("/");
});

// Delete Post
app.post("/delete/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(post => post.id !== postId);

    res.redirect("/");
});

// Edit Page
app.get("/edit/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    res.render("edit", { post });
});

// Update Post
app.post("/update/:id", (req, res) => {
    const { title, content } = req.body;
    const post = posts.find(p => p.id == req.params.id);

    if (post) {
        post.title = title;
        post.content = content;
    }

    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});