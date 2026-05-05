'use strict';

import logger from '../utils/logger.js';
import appStore from '../models/app-store.js';
import flightStore from '../models/flight-store.js';
import accounts from './accounts.js';

const start = {
  createView(request, response) {
    logger.info('Start page loading!');

const loggedInUser = accounts.getCurrentUser(request);

if (!loggedInUser) {
  response.redirect('/');
  return;
}

    const appInfo = appStore.getAppInfo();
    const airlines = flightStore.getUserAirlines(loggedInUser.id);

    let numAirlines = airlines.length;
    let numFlights = airlines.reduce((total, airline) => total + airline.flights.length, 0);
    let totalRating = airlines.reduce((total, airline) => total + (airline.rating || 0), 0);
    let average = numAirlines > 0 ? (totalRating / numAirlines).toFixed(2) : 0;

    let mostFlights = 0;
    let mostFlightsAirline = "";
    let leastFlights = 0;
    let leastFlightsAirline = "";

    if (airlines.length > 0) {
      mostFlights = airlines[0].flights.length;
      mostFlightsAirline = airlines[0].title;
      leastFlights = airlines[0].flights.length;
      leastFlightsAirline = airlines[0].title;

      for (let airline of airlines) {
        if (airline.flights.length > mostFlights) {
          mostFlights = airline.flights.length;
          mostFlightsAirline = airline.title;
        }
        if (airline.flights.length <leastFlights) {
          leastFlights = airline.flights.length;
          leastFlightsAirline = airline.title;
        }
      }
    }

    const statistics = {
      displayNumAirlines: numAirlines,
      displayNumFlights: numFlights,
      displayAverage: average,
      displayMostFlights: mostFlights,
      displayMostFlightsAirline: mostFlightsAirline,
      displayLeastFlights: leastFlights,
      displayLeastFlightsAirline: leastFlightsAirline,
    };

    const viewData = {
      title: 'Welcome to the Airline Flights!',
      id: 'start',
      info: appInfo[0],
      fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
      picture: loggedInUser.picture,
      stats: statistics,
    };

    response.render('start', viewData);
  },
};

export default start;
