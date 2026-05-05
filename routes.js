'use strict';

import express from 'express';
import start from './controllers/start.js';
import dashboard from './controllers/dashboard.js';
import about from './controllers/about.js';
import flight from './controllers/flight.js';
import accounts from './controllers/accounts.js';

const router = express.Router();

router.get('/', accounts.index);
router.get('/login', accounts.login);
router.get('/signup', accounts.signup);
router.get('/logout', accounts.logout);
router.post('/register', accounts.register);
router.post('/authenticate', accounts.authenticate);

router.get('/start', start.createView);
router.get('/dashboard', dashboard.createView);
router.get('/about', about.createView);
router.get('/flight/:id', flight.createView);
router.post('/dashboard/addairline', dashboard.addAirline);
router.get('/dashboard/deleteairline/:id', dashboard.deleteAirline);
router.post('/flight/:id/addflight', flight.addFlight);
router.get('/flight/:id/deleteflight/:flightid', flight.deleteFlight);
router.post('/flight/:id/updateflight/:flightid', flight.updateFlight);

router.get('/error', (request, response) => response.status(404).end('Page not found.'));

export default router;
