'use strict';

//shows messages in the console
import logger from "../utils/logger.js";
//getting app information from JSON
import appStore from '../models/app-store.js';

//controller for about page
const about = {
    //loads about page
  createView(request, response) {
    //getting app info from store
    const appInfo = appStore.getAppInfo();
        //data sends to hbs view
    const viewData = {
      title: "About",
      id: "about",
      info: appInfo[0],
    };
       //render for about.hbs page
    response.render("about", viewData);
  },
};
//makes it be able to be used in routes
export default about;
