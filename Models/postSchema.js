const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
title: { type: String, required: true, trim: true },
slug: { type: String, required: true, unique: true },
content: { type: String, required: true }, // raw Markdown
excerpt: { type: String, maxlength: 250 },
status: { type: String, enum: ['draft', 'published'], default: 'draft' },
author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

}, { timestamps: true });


module.exports = mongoose.model("Post",postSchema);

// tags: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tag' }],
// coverImage: { type: String, default: '' },