'use strict';

import logger from "../utils/logger.js";
import appStore from '../models/app-store.js';
import flightStore from '../models/flight-store.js';
import userStore from '../models/user-store.js';
import accounts from './accounts.js';

const about = {
createView(request, response) {
  logger.info("About page loading!");

  const loggedInUser = accounts.getCurrentUser(request);
  if (!loggedInUser) {
    response.redirect('/login');
    return;
  }

    const appInfo = appStore.getAppInfo();
    const allUsers = userStore.getAllUsers();
    const allAirlines = flightStore.getAllAirlines();
    const userAirlines = flightStore.getUserAirlines(loggedInUser.id);

    const totalFlights = allAirlines.reduce((total, airline) => total + airline.flights.length, 0);
    const userFlights = userAirlines.reduce((total, airline) => total + airline.flights.length, 0);

    const viewData = {
      title: "About",
      id: "about",
      info: appInfo[0],
      fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
      picture: loggedInUser.picture,
      stats: {
        totalUsers: allUsers.length,
        totalAirlines: allAirlines.length,
        totalFlights: totalFlights,
        userAirlines: userAirlines.length,
        userFlights: userFlights,
      },
    };

    response.render("about", viewData);
  },
};

export default about;
