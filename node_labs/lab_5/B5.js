// 5. Create a new URL object with base, then append pathname and query, also print
// the final URL
const url = new URL("https://example.com");
url.pathname = "/path/to/resource";
url.searchParams.append("key", "value");
console.log("Final URL:", url);
console.log("Final URL:", url.toString());
