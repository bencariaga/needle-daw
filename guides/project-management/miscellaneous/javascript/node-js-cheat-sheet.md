# Node.js Cheat Sheet

A quick reference for core Node.js modules and patterns.

---

## Table of Contents

- [Node.js Cheat Sheet](#nodejs-cheat-sheet)
  - [Table of Contents](#table-of-contents)
  - [Query String](#query-string)
  - [HTTP Server Example](#http-server-example)
  - [Cluster](#cluster)
  - [DNS](#dns)
  - [Globals](#globals)
  - [Error Handling](#error-handling)
  - [HTTPS](#https)
  - [Streams](#streams)
  - [Buffer](#buffer)
  - [Events](#events)

---

## Query String

```javascript
const querystring = require('querystring');

// Parse a query string
querystring.parse('w=%D6%D0%CE%C4&foo=bar', null, null, {
  decodeURIComponent: gbkDecodeURIComponent
});

// Stringify an object
querystring.stringify({
  foo: 'bar',
  baz: ['qux', 'quux'],
  corge: ''
});
```

---

## HTTP Server Example

```javascript
const http = require('http');
const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World\n');
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
```

---

## Cluster

Node.js runs in a single thread. To take advantage of multi‑core systems, you can use the `cluster` module to spawn child processes that share server ports.

```javascript
const cluster = require('cluster');
const http = require('http');
const numCPUs = require('os').cpus().length;

if (cluster.isMaster) {
  console.log(`Master ${process.pid} is running`);
  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died`);
  });
} else {
  // Workers can share any TCP connection
  http.createServer((req, res) => {
    res.writeHead(200);
    res.end('hello world\n');
  }).listen(8000);
  console.log(`Worker ${process.pid} started`);
}
```

---

## DNS

```javascript
const dns = require('dns');

// Lookup
dns.lookup('nodejs.org', (err, addresses, family) => {
  console.log('addresses:', addresses);
});

// Resolve IPv4
dns.resolve4('archive.org', (err, addresses) => {
  if (err) throw err;
  console.log(`addresses: ${JSON.stringify(addresses)}`);
  addresses.forEach((a) => {
    dns.reverse(a, (err, hostnames) => {
      if (err) throw err;
      console.log(`reverse for ${a}: ${JSON.stringify(hostnames)}`);
    });
  });
});
```

---

## Globals

| Global                                   | Description                         |
| ---------------------------------------- | ----------------------------------- |
| `__dirname`                              | Directory name of current module    |
| `__filename`                             | File name of current module         |
| `clearImmediate(immediateObject)`        | Clear an immediate                  |
| `clearInterval(intervalObject)`          | Clear an interval                   |
| `clearTimeout(timeoutObject)`            | Clear a timeout                     |
| `console`                                | Console object                      |
| `exports`                                | Export object                       |
| `global`                                 | Global object                       |
| `module`                                 | Current module reference            |
| `process`                                | Process object                      |
| `require()`                              | Require a module                    |
| `require.cache`                          | Cache of required modules           |
| `require.resolve()`                      | Resolve module filename             |
| `setImmediate(callback[, ...args])`      | Execute callback on next event loop |
| `setTimeout(callback, delay[, ...args])` | Execute callback after delay        |

---

## Error Handling

```javascript
// Add an 'error' event handler to a stream
const net = require('net');
const connection = net.connect('localhost');

connection.on('error', (err) => {
  // Handles connection reset, connection failure, etc.
  console.error(err);
});

connection.pipe(process.stdout);
```

---

## HTTPS

```javascript
// curl -k https://localhost:8000/
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('test/fixtures/keys/agent2-key.pem'),
  cert: fs.readFileSync('test/fixtures/keys/agent2-cert.pem')
};

https.createServer(options, (req, res) => {
  res.writeHead(200);
  res.end('hello world\n');
}).listen(8000);
```

---

## Streams

```javascript
const http = require('http');
const server = http.createServer((req, res) => {
  // req is an IncomingMessage (Readable Stream)
  // res is a ServerResponse (Writable Stream)

  let body = '';
  req.setEncoding('utf8');

  req.on('data', (chunk) => {
    body += chunk;
  });

  req.on('end', () => {
    try {
      const data = JSON.parse(body);
      res.write(typeof data);
      res.end();
    } catch (err) {
      res.statusCode = 400;
      return res.end(`error: ${err.message}`);
    }
  });
});

server.listen(1337);
```

---

## Buffer

```javascript
// Zero‑filled buffer of length 10
const buf1 = Buffer.alloc(10);

// Buffer of length 10, filled with 0x1
const buf2 = Buffer.alloc(10, 1);

// Uninitialized buffer (faster, but may contain old data)
const buf3 = Buffer.allocUnsafe(10);

// Buffer from array
const buf4 = Buffer.from([1, 2, 3]);

// Buffer from UTF‑8 string
const buf5 = Buffer.from('tést');

// Buffer from Latin‑1 string
const buf6 = Buffer.from('tést', 'latin1');
```

---

## Events

```javascript
const EventEmitter = require('events');
class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('event', function(a, b) {
  console.log(a, b, this);
  // Prints: ...
});

// Emit the event
myEmitter.emit('event', 'a', 'b');
```

---

> **Note:** This cheat sheet is based on Node.js core modules and patterns.  
> *Source: Cheatography – raffi001*
