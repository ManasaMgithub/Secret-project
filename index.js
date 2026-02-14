//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming

import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

var userIsAuthorised;

app.use(bodyParser.urlencoded({extended:true}));


function authorization(req,res,next){
    var pass=req.body["password"];

    if(pass == "ILoveProgramming"){
        userIsAuthorised=true;
    }

    else{
       userIsAuthorised=false;
    }
console.log(req.body["password"]);
    next();
}



app.get("/", (req, res) => {
  
  res.sendFile(__dirname + "/public/index.html");
});

app.use( authorization);

app.post("/check" , (req, res)=> {

  if(userIsAuthorised == true){
    res.sendFile(__dirname + "/public/secret.html");
 
  }

  else{
    res.sendFile(__dirname + "/public/index.html");
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
