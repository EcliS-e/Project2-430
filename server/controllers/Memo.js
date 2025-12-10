const models = require('../models');

const { Memo } = models;

const memoPage = async (req, res) => res.render('memos');

const getMemo = async (req, res) => {
  try {
    const query = { owner: req.session.account._id };
    const docs = await Memo.find(query).select('title body').lean().exec();
    return res.json({ memos: docs });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: 'Error retrieving memos!' });
  }
}; 

const deleteMemo = async (req, res) => {
  
    if (!req.body.title) {
    return res.status(400).json({ error: 'Name is reuired to perform a search' });
  }
  
  const query = { owner: req.session.account._id };
  try {
  const deleted = await  Memo.find(query).deleteOne({title: req.body.title}).exec;
console.log(deleted);
 return res.status(200, { message: "deleted sucessfully"});
  
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: 'Something went wrong' });
  }

};

const searchMemo = async (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({ error: 'Title is required to perform a search' });
  }

  let doc;
  try {
    doc = await Memo.findOne({ title: req.body.title }).exec();
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: 'Something went wrong' });
  }


  return res.json({ title: doc.title, body: doc.body });
};
const makeMemo = async (req, res) => {
  if (!req.body.title || !req.body.body) {
    return res.status(400).json({ error: 'Both title and body are required!' });
  }

  const memoData = {
    title: req.body.title,
    body: req.body.body,
    owner: req.session.account._id,
  };
  try {
    const newMemo = new Memo(memoData);
    await newMemo.save();
    return res.status(201).json({
      title: newMemo.title,
      body: newMemo.body,
    });
  } catch (err) {
    console.log(err);
    if (err.code === 11000) {
      console.log('Memo exists!');
      return res.status(400).json({ error: 'Memo already exists!' });
    }
    console.log('an error occured making the memo!');
    return res.status(500).json({ error: 'an error occured making the memo!' });
  }
};

module.exports = {
  memoPage,
  makeMemo,
  getMemo,
  deleteMemo,
  searchMemo
};
