import { describe, it, expect } from "vitest";
import { enquirySchema, normalizeIndianPhone, todayIST } from "@/lib/validation";
import { filterVenues, venues } from "@/data/venues";

const base = { customer_name: "Asha Rao", email: "asha@example.com", phone: "9876543210", venue_id: "x", event_type: "Weddings", event_date: "2999-01-01", guest_count: 100 };

describe("enquiry rules", () => {
  it("accepts Indian mobile formats", () => {
    expect(normalizeIndianPhone("+91 98765 43210")).toBe("9876543210");
    expect(normalizeIndianPhone("09876543210")).toBe("9876543210");
  });
  it("rejects non-Indian numbers", () => {
    expect(normalizeIndianPhone("1234567890")).toBeNull();
    expect(normalizeIndianPhone("98765")).toBeNull();
  });
  it("rejects past dates", () => {
    expect(enquirySchema.safeParse({ ...base, event_date: "2000-01-01" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...base, event_date: todayIST() }).success).toBe(true);
  });
  it("requires positive guest count", () => {
    expect(enquirySchema.safeParse({ ...base, guest_count: 0 }).success).toBe(false);
  });
  it("uses India time at the midnight boundary", () => {
    expect(todayIST(new Date("2026-11-28T18:29:00Z"))).toBe("2026-11-28");
    expect(todayIST(new Date("2026-11-28T18:30:00Z"))).toBe("2026-11-29");
  });
  it("rejects an invalid calendar date", () => {
    expect(enquirySchema.safeParse({ ...base, event_date: "2999-02-31" }).success).toBe(false);
  });
  it("rejects bad email", () => {
    expect(enquirySchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
  });
});

describe("venue filters", () => {
  it("combines location, guests and budget", () => {
    const r = filterVenues(venues, { location: "Goa", guests: 200, max: 200000 });
    expect(r.map((v) => v.id)).toEqual(["casa-del-mar-goa"]);
  });
  it("sorts by price ascending", () => {
    const r = filterVenues(venues, { sort: "price-asc" });
    expect(r.at(0)?.price).toBe(35000);
    expect(r.at(1)?.price).toBe(45000);
  });
});
