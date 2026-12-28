const request = require("request");

const forecast = (latitude, longitude, callback) => {
  const key = "WEATHER git add .git add .KEY";
  const url =
    "https://api.weatherapi.com/v1/current.json?key=" +
    key +
    "&q=" +
    latitude +
    "," +
    longitude;

  request({ url, json: true }, (error, response) => {
    if (error) {
      callback("Unable to connect to weather service", undefined);
    } else if (response.body.error) {
      callback(response.body.error.message, undefined);
    } else {
      callback(
        undefined,
        response.body.location.name +
          " - Temp: " +
          response.body.current.temp_c +
          " C"
      );
    }
  });
};

module.exports = forecast;