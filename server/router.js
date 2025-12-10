const controllers = require('./controllers');
const mid = require('./middleware');

const router = (app) => {
  app.get('/getMemos', mid.requiresLogin, controllers.Memo.getMemo);

  app.get('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
  app.post('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.login);

  app.post('/signup', mid.requiresSecure, mid.requiresLogout, controllers.Account.signup);

  // change your password
  app.post('/changePassword', mid.requiresSecure, mid.requiresLogin, controllers.Account.changePassword);
  

  app.get('/logout', mid.requiresLogin, controllers.Account.logout);

  // acess the page of memos
  app.get('/memo', mid.requiresSecure, mid.requiresLogin, controllers.Memo.memoPage);

  // make a memo
  app.post('/memo', mid.requiresSecure, mid.requiresLogin, controllers.Memo.makeMemo);
  // delete a memo of your choosing
  app.post('/deleteMemo', mid.requiresLogin, controllers.Memo.deleteMemo);
  //find a memo by name
app.post('/searchMemo', mid.requiresSecure, mid.requiresLogin, controllers.Memo.searchMemo);
  app.get('/', mid.requiresSecure, mid.requiresLogout, controllers.Welcome.welcomePage);
  app.get('/welcome', mid.requiresSecure, mid.requiresLogout, controllers.Welcome.welcomePage);

  app.get('/account', mid.requiresSecure, mid.requiresLogin, controllers.Account.accountPage);
  app.get('/getAccountDetails', mid.requiresLogout, controllers.Account.getAccountDetails);
};

module.exports = router;
