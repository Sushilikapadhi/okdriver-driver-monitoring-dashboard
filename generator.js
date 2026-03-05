const axios = require("axios");

setInterval(() => {

    const speed = Math.floor(Math.random() * 120);

    let event = "normal";

    if(speed > 80){
        event = "speeding";
    }

    const data = {
        driver_id: Math.floor(Math.random() * 5),
        speed: speed,
        event_type: event
    };

    axios.post("http://localhost:5000/event", data)
    .then(() => console.log("Event sent:", data))
    .catch(err => console.log(err));

}, 3000);