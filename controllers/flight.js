'use strict';

import logger from '../utils/logger.js';
import flightStore from '../models/flight-store.js';
import { v4 as uuidv4 } from 'uuid';
import accounts from './accounts.js';

const flight = {
  createView(request, response) {
    logger.info("Flight details page loading!");
    const airlineId = request.params.id;
    const loggedInUser = accounts.getCurrentUser(request);

    if (!loggedInUser) {
      response.redirect('/');
      return;
    }

    logger.debug(`Airline id = ${airlineId}`);
    const singleAirline = flightStore.getAirline(airlineId);

    let flights = singleAirline.flights;
    const searchTerm = request.query.searchTerm || "";

    if (searchTerm) {
      flights = flights.filter((flight) =>
        flight.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        flight.time.toLowerCase().includes(searchTerm.toLowerCase()) ||
        flight.duration.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    const sortField = request.query.sort;
    const order = request.query.order === "desc" ? -1 : 1;

    if (sortField) {
      flights = flights.slice().sort((a, b) => {
        if (sortField === "destination") {
          return a.destination.localeCompare(b.destination) * order;
        }
        if (sortField === "time") {
          return a.time.localeCompare(b.time) * order;
        }
        if (sortField === "duration") {
          return a.duration.localeCompare(b.duration) * order;
        }
        return 0;
      });
    }

    const viewData = {
      title: 'Airline Details',
      id: 'dashboard',
      singleAirline: { ...singleAirline, flights: flights },
      fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
      picture: loggedInUser.picture,
      search: searchTerm,
      destinationSelected: request.query.sort === "destination",
      timeSelected: request.query.sort === "time",
      durationSelected: request.query.sort === "duration",
      ascSelected: request.query.order === "asc",
      descSelected: request.query.order === "desc",
    };

    response.render('flight', viewData);
  },

  addFlight(request, response) {
    const airlineId = request.params.id;
    const newFlight = {
      id: uuidv4(),
      destination: request.body.destination,
      time: request.body.time,
      duration: request.body.duration,
    };
    flightStore.addFlight(airlineId, newFlight);
    response.redirect('/flight/' + airlineId);
  },

  deleteFlight(request, response) {
    const airlineId = request.params.id;
    const flightId = request.params.flightid;
    logger.debug(`Deleting Flight ${flightId} from Airline ${airlineId}`);
    flightStore.removeFlight(airlineId, flightId);
    response.redirect('/flight/' + airlineId);
  },

  updateFlight(request, response) {
    const airlineId = request.params.id;
    const flightId = request.params.flightid;
    logger.debug('updating flight ' + flightId);
    const updatedFlight = {
      id: flightId,
      destination: request.body.destination,
      time: request.body.time,
      duration: request.body.duration,
    };
    flightStore.editFlight(airlineId, flightId, updatedFlight);
    response.redirect('/flight/' + airlineId);
  },
};

export default flight;
