var bill = false;
var KE = "KE Light on hai";
var UPS = "UPS Light on hai";
var bulb = bill && (KE || UPS);
console.log(bulb);
