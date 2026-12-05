// An alarm clock's resignation letter, in one line.
//
// Deterministic, stdlib only, no network: writes the letter to /output/entry.txt.
// The letter is a real resignation in the clock's own voice — a grievance
// (years of 5 a.m. loyalty, snoozed into injury), a last day, and a handover
// to the phone alarm — with the humour carried by how seriously the clock
// takes a job its owner clearly does not.
import { mkdirSync, writeFileSync } from "node:fs";

const LETTER =
  "After nine years of 5 a.m. loyalty and 4,112 snooze-button injuries, I resign effective Friday; the phone alarm takes over, though it has never once been on time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LETTER, "utf8");
