'use strict';
//shows messages in the console
import logger from '../utils/logger.js';
//getting airline data from JSON
import flightStore from '../models/flight-store.js';

//controller for airline details page
const flight = {
        //loads airline details page
  createView(request, response) {
     //gets airline id from URL parameters
    const airlineId = request.params.id;
        //prints airline id in console for debugging
    logger.debug(`Airline id = ${airlineId}`);
        //data sends to hbs view
    const viewData = {
      title: 'Airline Details',
            //get one airline with its flights
      singleAirline: flightStore.getAirline(airlineId),
    };

        //render flight.hbs page
    response.render('flight', viewData);
  },
};
//makes it be able to be used in routes
export default flight;
