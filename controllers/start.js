'use strict';
//shows messages in the console
import logger from '../utils/logger.js';
//getting airline data from JSON
import appStore from '../models/app-store.js';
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

    if (airline.flights.length < leastFlights) {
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
    stats: statistics,
  };

  response.render('start', viewData);
},
};
//makes it be able to be used in routes
export default start;
