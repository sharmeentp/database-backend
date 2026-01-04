const express = require("express");
const mongoose = require("mongoose");
const Post = require("./model/postModel");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/postsDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/getPosts", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    console.log(error);
    res.status(500).send("Error fetching posts");
  }
});


app.post("/addPosts", async (req, res) => {
  const post = new Post({
    title: req.body.title,
    content: req.body.content
  });

  await post.save();
  res.send("Post Added");
});

app.delete("/delPosts/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.send("Post Deleted");
});

app.patch("/post/:id", async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, req.body);
  res.send("Post Updated");
});



app.listen(3000, () => {
  console.log("Server running on port 3000");
});
