'use strict';

import JsonStore from './json-store.js';

const flightStore = {
  store: new JsonStore('./models/flight-store.json', { flightCollection: [] }),
  collection: 'flightCollection',

  getAllAirlines() {
    return this.store.findAll(this.collection);
  },

  getAirline(id) {
    return this.store.findOneBy(this.collection, (airline) => airline.id === id);
  },
};

export default flightStore;
