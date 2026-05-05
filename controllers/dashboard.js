'use strict';

import { v4 as uuidv4 } from 'uuid';
import logger from '../utils/logger.js';
import flightStore from '../models/flight-store.js';
import accounts from './accounts.js';

const dashboard = {
  createView(request, response) {
    logger.info('Dashboard page loading!');

    const loggedInUser = accounts.getCurrentUser(request);

    if (loggedInUser) {
      const searchTerm = request.query.searchTerm || "";

      const airlines = searchTerm
        ? flightStore.searchUserAirlines(searchTerm, loggedInUser.id)
        : flightStore.getUserAirlines(loggedInUser.id);

      const sortField = request.query.sort;
      const order = request.query.order === "desc" ? -1 : 1;

      let sorted = airlines;

      if (sortField) {
        sorted = airlines.slice().sort((a, b) => {
          if (sortField === "title") {
            return a.title.localeCompare(b.title) * order;
          }
          if (sortField === "country") {
            return a.country.localeCompare(b.country) * order;
          }
          if (sortField === "flights") {
            return (a.flights.length - b.flights.length) * order;
          }

if (sortField === "rating") {
  return ((a.rating || 0) - (b.rating || 0)) * order;
}
          return 0;
        });
      }

      const viewData = {
        title: 'Airline Flights Dashboard',
        id: 'dashboard',
        fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
        picture: loggedInUser.picture,
        airlines: sortField ? sorted : airlines,
        search: searchTerm,
        titleSelected: request.query.sort === "title",
        countrySelected: request.query.sort === "country",
        flightsSelected: request.query.sort === "flights",
        ratingSelected: request.query.sort === "rating",
        ascSelected: request.query.order === "asc",
        descSelected: request.query.order === "desc",
      };


      logger.info('about to render ' + viewData.airlines);

      
      response.render('dashboard', viewData);
    } else {
      response.redirect('/');
    }
  },

  async addAirline(request, response) {
    const loggedInUser = accounts.getCurrentUser(request);
    const timestamp = new Date();

    let image = {
      url: "/airport.jpg",
      public_id: "",
    };

    if (request.files && request.files.picture) {
      image = await flightStore.store.addToCloudinary(request.files.picture);
    }

const newAirline = {
  id: uuidv4(),
  userid: loggedInUser.id,
  title: request.body.title,
  country: request.body.country,
  image: image.url,
  imageid: image.public_id,
rating: parseInt(request.body.rating),
  flights: [],
  date: timestamp,
};

    flightStore.addAirline(newAirline);
    response.redirect("/dashboard");
  },

  deleteAirline(request, response) {
    const airlineId = request.params.id;
    logger.debug(`Deleting Airline ${airlineId}`);
    flightStore.removeAirline(airlineId);
    response.redirect("/dashboard");
  },
};

export default dashboard;