const mongoose = require('mongoose');
const _ = require('underscore');

const setTitle = (name) => _.escape(name).trim();
const setBody = (body) => _.escape(body).trim();

const MemoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    set: setTitle,
  },
  body: {
    type: String,
    required: true,
    trim: true,
    set: setBody,
  },
  owner: {
    type: mongoose.Schema.ObjectId,
    required: true,
    ref: 'Account',
  },
  createdDate: {
    type: Date,
    default: Date.now,
  },
});

MemoSchema.statics.toAPI = (doc) => ({
  title: doc.title,
  body: doc.body,
});

const MemoModel = mongoose.model('Memo', MemoSchema);

module.exports = MemoModel;
