const fs=require("fs");

function run(){

setInterval(()=>{

const db=

JSON.parse(

fs.readFileSync(
"./db.json"
)

);

db
.subscribers
.forEach(user=>{

const age=

Date.now()

-

new Date(
user.date
);

const hours=

age/3600000;

if(

hours>24

&&

!user.welcomeSent

){

console.log(

"📨 Auto",

user.email

);

user
.welcomeSent=true;

}

});

fs.writeFileSync(

"./db.json",

JSON.stringify(
db,
null,
2
)

);

},60000);

}

module.exports={run};
