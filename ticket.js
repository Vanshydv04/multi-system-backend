const redis = require("redis");

const client = redis.createClient();

client.connect();

async function bookSeat(seat) {
const key = `seat:${seat}`;

const isBooked = await client.get(key);

if (isBooked) {
console.log("Seat already booked!");
} else {
await client.set(key, "booked");
console.log("Seat booked successfully!");
}
}

// Test booking
bookSeat(1);
