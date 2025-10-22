const post=require('../models/post');   

async function createPost(req, res) { try {
        const { title, content } = req.body;

        const newPost = new post({
            title,
            content,
            author: req.user.userId // automatically from token
        });

        const savedPost = await newPost.save();
        res.status(201).json(savedPost);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
module.exports = {
    createPost
};