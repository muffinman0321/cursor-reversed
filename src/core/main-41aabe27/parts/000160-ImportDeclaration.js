import { z as h } from "zod";
function Re(e) {
  return Object.assign(n => {
    if (e.findIndex(r => r === n) === -1) throw new Error(`Invalid value for enum: ${n}, expected one of: ${e.join(", ")}`);
    return n;
  }, {
    enumValues: e
  });
}
function we(e) {
  if (typeof e != "boolean") throw new Error(`Invalid value for boolean: ${e}`);
  return e;
}
function Y1(e) {
  if (typeof e != "string") throw new Error(`Invalid value for string: ${e}`);
  return e;
}
function ju(e) {
  if (typeof e != "number") throw new Error(`Invalid value for number: ${e}`);
  return e;
}
function Drt(e) {
  if (!Array.isArray(e)) throw new Error(`Invalid value for string array: ${e}`);
  return e.map(Y1);
}