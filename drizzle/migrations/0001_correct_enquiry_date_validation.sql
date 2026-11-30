CREATE OR REPLACE FUNCTION public.validate_enquiry_date() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.event_date < (now() AT TIME ZONE 'Asia/Kolkata')::date THEN
    RAISE EXCEPTION 'Event date cannot be in the past';
  END IF;
  RETURN NEW;
END $$;