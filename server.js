const express = require('express'),
      server = express(),
      cors = require('cors'),
      mongoose = require('mongoose'),
      bodyParser = require('body-parser');
require('dotenv').config({path: '.env'});

// PORT & HOST config
const port = process.env.PORT;
const host = process.env.HOST;
const origin = process.env.ORIGIN?process.env.ORIGIN : '*';
const methods = process.env.METHODS?process.env.METHODS
                .replace(/[\[\]']+/g, '')
                .split(',')
                .map(method => method.trim()) : '*';

// parse body json format & config cors-policy
server.use(bodyParser.json());
server.use(
    bodyParser.urlencoded({
    extended: false,
}));
const corsOptions = {
  origin: origin,
  credentials: true,
  methods: methods,
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'x-api-secret',
    'x-api-key'
  ]
};

server.use(cors(corsOptions));

server.use('/', express.static('./server/www'));

// API config
server.use("/test", (req, res)=>{
  try {
    res.send({code: 200, message: "Server is up & running..."});
  } catch(err) {
    res.send({code: err.statusCode, message: err.message, error: err.error});
  }
});

// create server
server.listen(port, ()=>{
    console.log("Server listening...");
    console.log("Web-API-server Url : " + host+':'+port);
})