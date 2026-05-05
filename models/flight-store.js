'use strict';

import logger from '../utils/logger.js';
import JsonStore from './json-store.js';

const flightStore = {
  store: new JsonStore('./models/flight-store.json', { flightCollection: [] }),
  collection: 'flightCollection',
  array: 'flights',

  getAllAirlines() {
    return this.store.findAll(this.collection);
  },

  getAirline(id) {
    return this.store.findOneBy(this.collection, (airline) => airline.id === id);
  },

  getUserAirlines(userid) {
    return this.store.findBy(this.collection, (airline => airline.userid === userid));
  },

  searchUserAirlines(search, userid) {
    return this.store.findBy(
      this.collection,
      (airline => airline.userid === userid &&
        (airline.title.toLowerCase().includes(search.toLowerCase()) ||
         airline.country.toLowerCase().includes(search.toLowerCase())))
    );
  },
addAirline(airline) {
  this.store.addCollection(this.collection, airline);
},

removeAirline(id) {
  const airline = this.getAirline(id);
  this.store.removeCollection(this.collection, airline);
},

  addFlight(id, flight) {
    this.store.addItem(this.collection, id, this.array, flight);
  },

  removeFlight(id, flightId) {
    this.store.removeItem(this.collection, id, this.array, flightId);
  },

  editFlight(id, flightId, updatedFlight) {
    this.store.editItem(this.collection, id, flightId, this.array, updatedFlight);
  },
};

export default flightStore;
