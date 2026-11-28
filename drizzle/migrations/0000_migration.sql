CREATE TABLE public.booking_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  customer_name text NOT NULL CHECK (char_length(customer_name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text NOT NULL CHECK (phone ~ '^[6-9][0-9]{9}$'),
  venue_id text NOT NULL CHECK (char_length(venue_id) <= 100),
  event_type text NOT NULL CHECK (char_length(event_type) <= 60),
  event_date date NOT NULL,
  guest_count integer NOT NULL CHECK (guest_count > 0 AND guest_count <= 100000),
  additional_requirements text CHECK (char_length(additional_requirements) <= 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.booking_enquiries TO service_role;
ALTER TABLE public.booking_enquiries ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.validate_enquiry_date() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.event_date < (now() AT TIME ZONE 'Asia/Kolkata')::date - 1 THEN
    RAISE EXCEPTION 'Event date cannot be in the past';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER booking_enquiries_validate_date BEFORE INSERT ON public.booking_enquiries
FOR EACH ROW EXECUTE FUNCTION public.validate_enquiry_date();

CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255),
  subject text NOT NULL CHECK (char_length(subject) <= 150),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;