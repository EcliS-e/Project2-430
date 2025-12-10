const models = require('../models');

const { Account } = models;

const loginPage = (req, res) => res.render('login');
const accountPage = (req, res) => res.render('account');

const logout = (req, res) => {
  req.session.destroy();
  return res.redirect('/');
};

const login = (req, res) => {
  const username = `${req.body.username}`;
  const pass = `${req.body.pass}`;

  if (!username || !pass) {
    return res.status(400).json({ error: 'All fields are required!' });
  }

  return Account.authenticate(username, pass, (err, account) => {
    if (err || !account) {
      return res.status(401).json({ error: 'Wrong username or password!' });
    }
    req.session.account = Account.toAPI(account);
    return res.json({ redirect: '/memo' });
  });
};

const signup = async (req, res) => {
  const username = `${req.body.username}`;
  const pass = `${req.body.pass}`;
  const pass2 = `${req.body.pass2}`;

  if (!username || !pass || !pass2) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (pass !== pass2) {
    return res.status(400).json({ error: 'Passwords do not match' });
  }

  try {
    const hash = await Account.generateHash(pass);
    const newAccount = new Account({ username, password: hash });
    await newAccount.save();
    req.session.account = Account.toAPI(newAccount);
    return res.json({ redirect: '/memo' });
  } catch (err) {
    console.log(err);
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Username already in use!' });
    }
  } return res.status(500).json({ error: 'An error occured' });
};


const changePassword = async (req, res) => {
  const pass = `${req.body.pass}`;
  const pass2 = `${req.body.pass2}`;

  if (!pass || !pass2) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (pass !== pass2) {
    return res.status(400).json({ error: 'Passwords do not match' });
  }

  try {


    const hash = await Account.generateHash(pass);
    const query = req.session.account;
    console.log(query.password);
    const docs = Account.find(query).findOneAndUpdate({}, { $set: { password: hash } });

    console.log(docs);
    console.log('sucess');

    console.log(docs.password);
    return res.json({ redirect: '/logout' });
  } catch (err) {
    console.log(err);
    if (err.code === 11000) {
      return res.status(400).json({ error: 'password already in use!' });
    }
  }

  return res.status(500).json({ error: 'something went wrong' });
  // return res.statu(message: "password changed");
};

// get account details to send to account. JSX
const getAccountDetails = async (req, res) => {
  try {
    const query = { owner: req.session.account._id };
    const docs = await Account.find(query).select('username createdDate premium').lean().exec();
    console.log(docs);
    return res.json({ accountInfo: docs });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: 'Error retrieving info!' });
  }
};

module.exports = {
  loginPage,
  changePassword,
  login,
  logout,
  signup,
  accountPage,
  getAccountDetails,
};
