const ExpressError = require('./utils/ExpressError');
const { blogschema, reviewSchema, pwSchema } = require('./schemas.js');
const Campground = require('./models/blog');
const comment = require('./models/comment');

module.exports.isLoggedIn = (req, res, next) => {
    if(!req.isAuthenticated()){
        req.session.returnTo = req.originalUrl;
        req.flash('error','You must signed in!!!');
        return res.redirect('/login');
    }
    next();
}

module.exports.validateblog = (req, res, next) => {
    const { error } = blogschema.validate(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(',');
        throw new ExpressError(msg, 400);
    } else {
        next();
    }
}

module.exports.isAuthor = async(req, res, next) => {
    const {id} = req.params;
    const blog = await Campground.findById(id);
    if(!blog.author.equals(req.user._id)){
        req.flash('error','You do not have the permission');
        return res.redirect(`/blogs/${id}`);
    }
    next();
}

module.exports.isCommentAuthor = async(req, res, next) => {
    const {id, c_id} = req.params;
    const comm = await comment.findById(c_id);
    if(!comm.author.equals(req.user._id)){
        req.flash('error','You do not have the permission');
        return res.redirect(`/blogs/${id}`);
    }
    next();
}

module.exports.validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(',');
        throw new ExpressError(msg, 400);
    } else {
        next();
    }
}

module.exports.passpattern = (req, res, next) => {
    if (!req.body.password) {
        throw new ExpressError('Password is required', 400);
    }
    const {error} = pwSchema.validate(req.body.password);
    if (error) {
        const msg = error.details.map(el => el.message).join(',');
        req.flash('error', 'Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character');
        return res.redirect('/register');
    }
    next();
}
