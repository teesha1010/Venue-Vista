import { createServerFn } from "@tanstack/react-start";
import { enquirySchema, contactSchema, normalizeIndianPhone } from "./validation";
import { getVenue } from "@/data/venues";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const venue = getVenue(data.venue_id);
    if (!venue) throw new Error("Selected venue was not found");
    if (!venue.eventTypes.some(t => t === data.event_type)) throw new Error("Event type is not supported by this venue");
    const phone = normalizeIndianPhone(data.phone);
    if (!phone) throw new Error("Invalid phone number");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const bytes = crypto.getRandomValues(new Uint8Array(3));
    const reference = "VV-" + new Date().getFullYear() + "-" + Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    const { error } = await supabaseAdmin.from("booking_enquiries").insert({
      reference,
      customer_name: data.customer_name,
      email: data.email.toLowerCase(),
      phone,
      venue_id: data.venue_id,
      event_type: data.event_type,
      event_date: data.event_date,
      guest_count: data.guest_count,
      additional_requirements: data.additional_requirements || null,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      throw new Error("We couldn't save your enquiry. Please try again.");
    }
    return { reference };
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_messages").insert({ ...data, email: data.email.toLowerCase() });
    if (error) {
      console.error("contact insert failed", error.message);
      throw new Error("We couldn't send your message. Please try again.");
    }
    return { ok: true };
  });
