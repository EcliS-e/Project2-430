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
    return res.status(500).json({ error: 'Error retrieving domos!' });
  }
};

const makeMemo = async (req, res) => {
  if (!req.body.title || !req.body.body) {
    return res.status(400).json({ error: 'Both name age  and occupation are required!' });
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
      return res.status(400).json({ error: 'Memo already exists!' });
    }
    return res.status(500).json({ error: 'an error occured making the memo!' });
  }
};

module.exports = {
  memoPage,
  makeMemo,
  getMemo,
};
