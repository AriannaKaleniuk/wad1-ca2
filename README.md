# Airline Flights App

This project is based on the assignment one starter app and follows the same MVC structure covered in labs, lectures.

It succesfully displays a collection of airlines and their scheduled flights. Users can see different airlines on the dashboard and click to see flight details such as destination, departure time and flight duration.

This app also includes an about page with contact details, a location map and some basic information.

## Views
- Homepage
- Dashboard
- Collection Details
- About


## Assignment 2 Updates
In Assignment 2, new functionality and features were added:
From now, users can now sign up, log in and log out in website (authentication system)
Each user can manage their own airlines and flights making collections
Added search and sort functionality on dashboard and flight pages to make it easy to find collections
Users can add, update and delete airlines and flights so basically enabled full CRUD functionality
Added image upload for airlines and user profile using Cloudinary
Added rating system for airlines with star display
There is now custom helper functions (e.g. stars, highlightPopular)
Added a bit of personal statistic on the start and and the full one on about page (e.g. total airlines, flights, average rating)
Improved UI with styling and better layout

## Run the project
npm install
npm start

And then open `http://localhost:3000` in your browser
