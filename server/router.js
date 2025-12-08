const controllers = require('./controllers');
const mid = require('./middleware');

const router = (app) => {
  app.get('/getMemos', mid.requiresLogin, controllers.Memo.getMemo);

  app.get('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
  app.post('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.login);

  app.post('/signup', mid.requiresSecure, mid.requiresLogout, controllers.Account.signup);
  app.post('/changePassword', mid.requiresSecure, mid.requiresLogin, controllers.Account.changePassword);

  app.get('/logout', mid.requiresLogin, controllers.Account.logout);

  app.get('/memo', mid.requiresLogin, controllers.Memo.memoPage);
  app.post('/memo', mid.requiresLogin, controllers.Memo.makeMemo);

  app.get('/', mid.requiresSecure, mid.requiresLogout, controllers.Welcome.welcomePage);
  app.get('/welcome', mid.requiresSecure, mid.requiresLogout, controllers.Welcome.welcomePage);

  app.get('/Account', mid.requiresSecure, mid.requiresLogout, controllers.Account.accountPage);
};

module.exports = router;
