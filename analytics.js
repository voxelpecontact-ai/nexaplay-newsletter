const fs=require("fs");

const DB="./db.json";

function db(){

return JSON.parse(
fs.readFileSync(DB)
);

}

function save(data){

fs.writeFileSync(
DB,
JSON.stringify(
data,
null,
2
)
);

}

function emailSent(){

const data=db();

data.analytics.emailsSent++;

save(data);

}

function opened(){

const data=db();

data.analytics.opens++;

save(data);

}

function clicked(){

const data=db();

data.analytics.clicks++;

save(data);

}

module.exports={

emailSent,
opened,
clicked

};
