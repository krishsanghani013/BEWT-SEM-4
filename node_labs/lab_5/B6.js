// 6. Create an EventEmitter instance, Register an event "greet" and print a message
// when triggered. Fire that event manually using .emit().
const EventEmitter = require("events");
const emmiter = new EventEmitter();

emmiter.on("greet", () => {
  console.log("Hello World!!!");
});

emmiter.emit("greet");
