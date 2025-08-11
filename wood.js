function calWood(chair, table, bed){
  const calchair = chair * 3;
  const calTable =  table * 10;
  const calBed = bed * 20;
  
  const calculateTotal =  calchair + calTable + calBed;
  return calculateTotal;
}
const chair = 5;
const table = 5;
const bed = 2; 
const totalWood = calWood(chair, table, bed);
console.log(totalWood)