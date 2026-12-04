// COPPERLINE // Production telemetry
// The shift plan expects 60 rotors per minute.
// The output belt counted 48 rotors per minute.
// Expected after repair: RUNNING, 48 / 60, 80% efficiency.

const product = "Rotors";
const targetPerMinute = 60;
const actualPerMinute = 48;

let lineStatus = "STANDBY";
lineStatus = "RUNNING";

const efficiency = Math.round(actualPerMinute / targetPerMinute * 100);

console.log("Product:", product);
console.log("Line status:", lineStatus);
console.log("Output:", actualPerMinute, "/", targetPerMinute, "per minute");
console.log("Efficiency:", efficiency + "%");

const buttonsReachable = true;
const focusVisible = true;
const diagramHasAlt = false;
const headingOrderValid = true;
const issuesFound = 1;

console.log("Buttons reachable:", buttonsReachable);
console.log("Focus visible:", focusVisible);
console.log("Diagram has alt:", diagramHasAlt);
console.log("Heading order valid:", headingOrderValid);
console.log("Issues found:", issuesFound);
