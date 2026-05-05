'use strict';

import logger from '../utils/logger.js';
import userStore from '../models/user-store.js';
import { v4 as uuidv4 } from 'uuid';

const accounts = {

  index(request, response) {
    const viewData = {
      title: 'Login or Signup',
    };
    response.render('index', viewData);
  },

  login(request, response) {
    const viewData = {
      title: 'Login to the Service',
    };
    response.render('login', viewData);
  },

  logout(request, response) {
    response.cookie('airline', '');
    response.redirect('/');
  },

  signup(request, response) {
    const viewData = {
      title: 'Register for the Service',
    };
    response.render('signup', viewData);
  },

register(request, response) {
  const user = request.body;
  user.id = uuidv4();

  const file = request.files ? request.files.picture : null;

  userStore.addUser(user, file, function () {
    response.cookie('airline', user.email);
    logger.info('registering and logging in ' + user.email);
    response.redirect('/start');
  });
},

  authenticate(request, response) {
    const user = userStore.getUserByEmail(request.body.email);

    if (user && user.password === request.body.password) {
      response.cookie('airline', user.email);
      logger.info('logging in ' + user.email);
      response.redirect('/start');
    } else {
      response.redirect('/login');
    }
  },

  getCurrentUser(request) {
    const userEmail = request.cookies.airline;
    return userStore.getUserByEmail(userEmail);
  },
};

export default accounts;
