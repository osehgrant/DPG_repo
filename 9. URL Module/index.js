import { URL } from "url";

const myURL = new URL(
  "https://www.example.com:8080/path/name?search=test#hash"
);

//console.log('Href:', myURL.href);
//console.log(myURL.hash);
//console.log(myURL.host);
//console.log(myURL.hostname);
//console.log(myURL.port);
//console.log(myURL.protocol);
//console.log(myURL.searchParams);
console.log(myURL.toString());
console.log(myURL.toJSON());
