const day = "Mon";

switch (day) {
  case "Sat":
  case "Sun":
    console.log("Weekend");
    break;               //without break, the next case also runs
  case "Fri":
    console.log("Almost weekend");
    break;
  default:
    console.log("Working day");
}