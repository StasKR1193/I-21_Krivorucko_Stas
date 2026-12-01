"use strict";

console.log("JavaScript успішно підключено!");

const name = "Олена";
let age = 20;
let gpa = 9.5;
let isStudent = true;
let undef;
let empty = null;
const big = 12345678901234567890n;
const sym = Symbol("id");

console.log(name, typeof name);
console.log(age, typeof age);
console.log(gpa, typeof gpa);
console.log(isStudent, typeof isStudent);
console.log(undef, typeof undef);
console.log(empty, typeof empty);
console.log(big, typeof big);
console.log(sym, typeof sym);

let v1 = "125"; let r1 = Number(v1);
console.log(v1, typeof v1, r1, typeof r1);

let v2 = "15.75"; let r2 = Number(v2);
console.log(v2, typeof v2, r2, typeof r2);

let v3 = 250; let r3 = String(v3);
console.log(v3, typeof v3, r3, typeof r3);

let v4 = true; let r4 = String(v4);
console.log(v4, typeof v4, r4, typeof r4);

let v5 = "false"; let r5 = Boolean(v5);
console.log(v5, typeof v5, r5, typeof r5);

let v6 = 0; let r6 = Boolean(v6);
console.log(v6, typeof v6, r6, typeof r6);

let v7 = 1; let r7 = Boolean(v7);
console.log(v7, typeof v7, r7, typeof r7);

let v8 = null; let r8 = Number(v8);
console.log(v8, typeof v8, r8, typeof r8);

let v9 = "45px"; let r9 = Number(v9);
console.log(v9, typeof v9, r9, typeof r9);

let v10 = "12.5kg"; let r10 = Number(v10);
console.log(v10, typeof v10, r10, typeof r10);

const a = "25";
const b = "5";
const numA = Number(a);
const numB = Number(b);

console.log(numA + numB);
console.log(numA - numB);
console.log(numA * numB);

console.log("25" + "5");

console.log(Number("hello"));
console.log(Number(""));
console.log(Boolean("0"));
console.log(Boolean(""));
console.log(String(null));
console.log("10" + 5);
console.log("10" - 5);
console.log(typeof null);