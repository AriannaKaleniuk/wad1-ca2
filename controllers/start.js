'use strict';
//shows messages in the console
import logger from '../utils/logger.js';
//getting airline data from JSON
import appStore from '../models/app-store.js';

//controller for start page
const start = {
    //loads start page
  createView(request, response) {
        //plays message when dashboard page loads
    logger.info('Start page loading!');
        //gets app info from the store
    const appInfo = appStore.getAppInfo();
          //data sends to hbs view
    const viewData = {
      title: 'Welcome to the Airline Flights!',
      info: appInfo[0],
    };
        //render start.hbs page
    response.render('start', viewData);
  },
};
//makes it be able to be used in routes
export default start;
