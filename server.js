'use strict';

import express from 'express';
import routes from "./routes.js";
import logger from "./utils/logger.js";
import { create } from 'express-handlebars';
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(fileUpload({ useTempFiles: true }));

const handlebars = create({
  extname: '.hbs',
  helpers: {
    uppercase: (inputString) => {
      return inputString.toUpperCase();
    },

    imageUrl: (image) => {
      if (!image) {
        return "/airport.jpg";
      }
      if (typeof image === "string") {
        if (image.startsWith("http") || image.startsWith("/")) {
          return image;
        }
        return "/" + image;
      }
      if (image.url) {
        return image.url;
      }
      return "/airport.jpg";
    },

    formatDate: (date) => {
      let dateCreated = new Date(date);
      let options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "2-digit",
      };
      return `${dateCreated.toLocaleDateString("en-IE", options)}`;
    },

    stars: (rating) => {
  let result = "";
  for (let i = 0; i < 5; i++) {
    if (i < rating) {
      result += "⭐";
    } else {
      result += "☆";
    }
  }
  return result;
},


highlightPopular: (rating) => {
  let message = "";
  if (rating >= 4) {
    message = " Popular with listeners!";
  }
  return message;
},
  },
});

app.engine(".hbs", handlebars.engine);
app.set("view engine", ".hbs");

app.use("/", routes);

app.listen(port, () => logger.info(`Your app is listening on port ${port}`));
