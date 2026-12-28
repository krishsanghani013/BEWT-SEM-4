// 4. Write a program that parses the given URL, Print protocol, hostname, pathname,
// and query parameters separately.
const myUrl = new URL("https://randomurl.github.io/?v=YWJjZGVmZ2hp");

console.log("Protocol:", myUrl.protocol);
console.log("Hostname:", myUrl.hostname);
console.log("Pathname:", myUrl.pathname);
console.log("Query Parameters:", myUrl.searchParams);