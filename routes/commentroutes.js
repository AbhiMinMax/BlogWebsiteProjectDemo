const express = require('express');
const router = express.Router({ mergeParams: true });
const catchAsync = require('../utils/catchAsync');
const ExpressError = require('../utils/ExpressError');
const Comment = require('../models/comment');
const Blog = require('../models/blog');
const { validateReview, isLoggedIn, isCommentAuthor } = require('../middleware');

router.post('/', isLoggedIn, validateReview, catchAsync(async (req, res) => {
    const blog = await Blog.findById(req.params.id);
    const comm = new Comment(req.body.review);
    comm.author = req.user._id;
    blog.reviews.push(comm);
    await comm.save();
    await blog.save();
    req.flash('success', 'Successfully Created a new Review!');
    res.redirect(`/blogs/${blog._id}`);
}))

router.delete('/:c_id', isLoggedIn, isCommentAuthor, catchAsync(async (req, res) => {
    const { id, c_id } = req.params;
    await Blog.findByIdAndUpdate(id, { $pull: { reviews: c_id } });
    await Comment.findByIdAndDelete(c_id);
    req.flash('success', 'Successfully deleted the Comment');
    res.redirect(`/blogs/${id}`);
}))

module.exports = router;
