import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateClinicSimulation, parseSimulationValue } from "../src/utils/clinic-simulation.ts";

const zero = {
  contacts: 0, bookingRate: 0, attendanceRate: 0, closingRate: 0,
  treatmentValue: 0, dailyAds: 0, whatsappFees: 0,
};

test("keeps fractional expected counts through the revenue calculation", () => {
  const result = calculateClinicSimulation({
    contacts: 120, bookingRate: 30, attendanceRate: 60, closingRate: 25,
    treatmentValue: 800, dailyAds: 40, whatsappFees: 100,
  });
  assert.equal(result.evaluations, 36);
  assert.ok(Math.abs(result.attendances - 21.6) < 1e-10);
  assert.ok(Math.abs(result.treatments - 5.4) < 1e-10);
  assert.ok(Math.abs(result.revenue - 4320) < 1e-10);
  assert.equal(result.investment, 2297);
  assert.ok(Math.abs(result.balance - 2023) < 1e-10);
  assert.ok(Math.abs(result.multiplier - 4320 / 2297) < 1e-10);
});

test("zero inputs keep the base cost and produce a negative balance", () => {
  assert.deepEqual(calculateClinicSimulation(zero), {
    evaluations: 0, attendances: 0, treatments: 0, revenue: 0,
    investment: 997, balance: -997, multiplier: 0,
  });
});

test("preserves a negative balance when some revenue is projected", () => {
  const result = calculateClinicSimulation({
    contacts: 1, bookingRate: 100, attendanceRate: 100, closingRate: 100,
    treatmentValue: 200, dailyAds: 12.5, whatsappFees: 27.25,
  });
  assert.equal(result.revenue, 200);
  assert.equal(result.investment, 1399.25);
  assert.equal(result.balance, -1199.25);
  assert.equal(result.multiplier, 200 / 1399.25);
});

test("handles every field at its upper limit with finite results", () => {
  const result = calculateClinicSimulation({
    contacts: 10000, bookingRate: 100, attendanceRate: 100, closingRate: 100,
    treatmentValue: 100000, dailyAds: 10000, whatsappFees: 100000,
  });
  assert.equal(result.revenue, 1_000_000_000);
  assert.equal(result.investment, 400_997);
  assert.equal(result.balance, 999_599_003);
  assert.ok(Object.values(result).every(Number.isFinite));
});

test("validates Brazilian decimal input and rejects invalid and out-of-range values", () => {
  assert.equal(parseSimulationValue("dailyAds", " 42,70 "), 42.7);
  assert.equal(parseSimulationValue("bookingRate", "100,00"), 100);
  for (const invalid of ["", "-1", "100,01", "2,345", "NaN", "Infinity", "1e2", "40abc"]) {
    assert.equal(parseSimulationValue("bookingRate", invalid), null);
  }
  assert.equal(parseSimulationValue("contacts", "3,0"), null);
  assert.equal(parseSimulationValue("contacts", "10001"), null);
  for (const value of [NaN, Infinity, 101, -1]) {
    assert.throws(() => calculateClinicSimulation({ ...zero, closingRate: value }), RangeError);
  }
});
