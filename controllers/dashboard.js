'use strict';
//shows messages in the console
import logger from '../utils/logger.js';
//getting airline data from JSON
import flightStore from '../models/flight-store.js';

//controller for dashboard page
const dashboard = {
      //loads dashboard page
  createView(request, response) {
    //plays message when dashboard page loads
    logger.info('Dashboard page loading!');

      //data sends to dashboard view
    const viewData = {
      title: 'Airline Flights Dashboard',
      id: 'dashboard',
            //takes all airlines from JSON store
      airlines: flightStore.getAllAirlines(),
    };
       //render for dashboard.hbs page
    response.render('dashboard', viewData);
  },
};
//makes it be able to be used in routes
export default dashboard;
