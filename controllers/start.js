'use strict';
//shows messages in the console
import logger from '../utils/logger.js';
//getting airline data from JSON
import appStore from '../models/app-store.js';
//
import flightStore from '../models/flight-store.js';

//controller for start page
const start = {
    //loads start page
createView(request, response) {
  logger.info('Start page loading!');

  const appInfo = appStore.getAppInfo();
  const airlines = flightStore.getAllAirlines();

  let numAirlines = airlines.length;

  let numFlights = airlines.reduce((total, airline) => total + airline.flights.length, 0);

  let average = numAirlines > 0 ? (numFlights / numAirlines).toFixed(2) : 0;

  const statistics = {
    displayNumAirlines: numAirlines,
    displayNumFlights: numFlights,
    displayAverage: average,
  };

  const viewData = {
    title: 'Welcome to the Airline Flights!',
    id: 'start',
    info: appInfo[0],
    stats: statistics,
  };

  response.render('start', viewData);
},
};
//makes it be able to be used in routes
export default start;
