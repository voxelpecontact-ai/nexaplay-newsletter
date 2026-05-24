function getSubscribers(
db,
segment
){

if(segment==="all")
return db.subscribers;

if(segment==="new"){

return db
.subscribers
.filter(

u=>u.type==="new"

);

}

if(segment==="premium"){

return db
.subscribers
.filter(

u=>u.tags?.includes(
"premium"
)

);

}

return [];

}

module.exports={
getSubscribers
};
