import { createClient } from "redis";

const Redisclient = createClient({
    url: "redis://redis:6379",
})
Redisclient.on("error", (err) => {
  console.error("Redis Error:", err);
});

await Redisclient.connect();

export default Redisclient;