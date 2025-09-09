import http from "k6/http";
import { sleep, check } from "k6";

export const options = {
  vus: 40,          // 40 virtual users
  duration: "30s",  // run for 30 seconds
};

export default function () {
  const res = http.get("https://your-website.example/");
  check(res, { "status is 200": (r) => r.status === 200 });
  sleep(1);
}
