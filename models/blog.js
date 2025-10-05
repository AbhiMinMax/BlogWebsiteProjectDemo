const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Comment = require('./comment');

const BlogSchema = new Schema({
    title: String,
    image: String,
    body: String,
    description: String,
    author: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Review'
        }
    ]
});

BlogSchema.post('findOneAndDelete', async function (doc) {
    if(doc){
        await Comment.deleteMany({
            _id:{
                $in:doc.reviews
            }
        })
    }
})

module.exports = mongoose.model('Campground', BlogSchema);
