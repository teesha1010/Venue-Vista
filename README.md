# Venue Moment Finder

# Project: VenueVista – Premium Event Venue Discovery & Booking Platform

Build a visually exceptional, premium, modern and fully responsive event venue discovery platform called **VenueVista**.

## 1. Product Vision

VenueVista helps people discover, explore, compare and enquire about beautiful event venues for weddings, corporate gatherings, birthdays, private parties, engagements and other celebrations.

The website should look like a premium luxury hospitality brand, not a generic booking website or admin dashboard.

The landing page is the most important part of the entire project. Prioritise its visual quality, layout, imagery, typography, animations and storytelling.

## 2. Design Direction

Create a sophisticated luxury editorial aesthetic inspired by premium hospitality brands and modern wedding magazines.

Brand name: VenueVista

Tagline: "Find the space. Create the moment."

Colour palette:
- Warm ivory: #F8F5EF
- Soft cream: #F1EADF
- Charcoal: #252525
- Muted burgundy: #873F48
- Champagne gold: #C5A46D
- White: #FFFFFF

Typography:
- Playfair Display for large headings.
- DM Sans for body text, buttons and navigation.

Visual direction:
- Large cinematic venue photographs.
- Elegant editorial layouts.
- Generous whitespace.
- Sophisticated image overlays.
- Rounded image corners.
- Subtle shadows.
- Fine gold accent lines.
- Smooth hover animations.
- Soft scroll reveal animations.
- Elegant transitions between sections.

Avoid excessive gradients, bright colours, cartoon illustrations, generic SaaS layouts and unnecessary dashboard components.

Use high-quality, publicly available venue and hospitality photography. Ensure all images load properly and have appropriate fallbacks.

## 3. Landing Page – Highest Priority

Build a visually stunning landing page with the following sections.

### Section 1: Navigation
Create a sticky, transparent-to-solid navigation bar.

Left: VenueVista logo with an elegant custom icon.

Centre/right navigation:
- Home
- Explore Venues
- Categories
- About Us
- Contact

Include a prominent "Find Your Venue" CTA.

Mobile: Use a functional hamburger navigation.

### Section 2: Hero
Use a full-width, cinematic photograph of a luxurious Indian wedding venue or palace ballroom.

Apply a subtle dark overlay for text readability.

Main headline:
"Find the perfect place for your unforgettable moments."

Supporting text:
"From intimate celebrations to grand occasions, discover extraordinary spaces for life's most beautiful moments."

Add a premium search panel containing:
- Location
- Event type
- Number of guests
- Budget range

Add a primary button: "Explore Venues".

The search panel should be visually integrated with the hero rather than looking like a generic form.

### Section 3: Explore by Occasion
Heading: "Every Occasion Deserves an Extraordinary Setting."

Create four large photographic category cards:
- Weddings
- Corporate Events
- Private Parties
- Engagements & Celebrations

Each card must have an image overlay, elegant typography and hover zoom animation.

Clicking a category should navigate to the Explore page with the appropriate event filter applied.

### Section 4: Featured Venues
Heading: "Spaces That Make Every Moment Special."

Create a sophisticated venue card grid featuring at least six sample venues.

Each card should include:
- Large venue photograph.
- Venue name.
- Location.
- Venue category.
- Guest capacity.
- Starting price in INR.
- Rating.
- View Details CTA.
- Favourite button.

Use attractive layouts with consistent image ratios.

### Section 5: Why VenueVista
Heading: "A Better Way to Find Your Perfect Venue."

Create four elegant feature blocks:
- Handpicked Venues.
- Transparent Pricing.
- Effortless Enquiries.
- Memorable Experiences.

Use minimal icons and short descriptions.

### Section 6: Signature Venue Spotlight
Create an editorial split-layout section.

Use a large photograph of a luxury palace or heritage wedding venue on one side.

On the other side display:
"Beyond Ordinary. Truly Unforgettable."

Include a short description, location, capacity, starting price and "Explore This Venue" button.

### Section 7: Pricing & Planning
Heading: "Something Beautiful for Every Budget."

Create three attractive indicative budget categories:
- Intimate Celebrations – Starting from ₹25,000.
- Elegant Gatherings – Starting from ₹75,000.
- Grand Celebrations – Starting from ₹1,50,000.

Clearly state that these are indicative sample budgets, not guaranteed venue quotations.

Include a CTA to explore venues.

### Section 8: How It Works
Create a clean three-step section:
1. Discover – Explore curated venues.
2. Compare – Find the venue that matches your needs.
3. Enquire – Send your event requirements directly.

Use elegant numbered steps and connecting lines.

### Section 9: Testimonials
Create a premium testimonial carousel with three sample customer reviews.

Include customer names, event types, star ratings and short reviews. Clearly treat all reviews as sample demonstration content.

### Section 10: Final CTA and Footer
Create a full-width photographic CTA.

Headline:
"Your Perfect Celebration Starts Here."

Supporting text:
"Discover the venue. Imagine the moment. Make it unforgettable."

Button: "Explore All Venues".

Footer should include:
- VenueVista branding.
- Quick navigation.
- Venue categories.
- Contact information.
- Social media links.
- Copyright information.

## 4. Explore Venues Page

Route: /venues

Create a premium venue discovery page.

Include:
- Page heading and introductory text.
- Search input.
- Location filter.
- Event type filter.
- Guest capacity filter.
- Minimum and maximum budget filters.
- Clear all filters button.
- Number of matching results.
- Grid/list presentation of venues.

All filters must work together and update the displayed results.

Add sorting options:
- Recommended.
- Price: Low to High.
- Price: High to Low.
- Highest Rated.

Add a proper empty state when no venue matches the filters.

## 5. Venue Details Page

Route: /venues/:id

Create an attractive venue details page with:
- Large hero image.
- Image gallery.
- Venue name and location.
- Rating and sample review count.
- Starting price.
- Guest capacity.
- Description.
- Amenities.
- Event types supported.
- Venue highlights.
- Location information.
- Related venues.

Add a prominent "Send Enquiry" button.

The selected venue ID must be passed to the enquiry page.

## 6. Booking Enquiry Page

Route: /enquire/:id

Build a beautiful, responsive enquiry form.

Fields:
- Full name.
- Email address.
- Phone number.
- Selected venue.
- Event type.
- Event date.
- Expected guest count.
- Additional requirements.

Validation:
- All required fields must be validated.
- Validate email format.
- Validate Indian phone numbers.
- Guest count must be a positive number.
- Event date must not be in the past.
- Display clear field-level validation messages.

Show loading, success and error states.

On successful submission, show a beautiful confirmation screen with the enquiry reference number.

## 7. About and Contact Pages

About page:
- Brand introduction.
- Our mission.
- Why choose VenueVista.
- Brand values.

Contact page:
- Contact form.
- Email information.
- Phone information.
- Location information.
- Form validation and success states.

## 8. Technical Requirements

Use:
- React.
- TypeScript.
- Tailwind CSS.
- Reusable components.
- Lucide icons.
- Clean component architecture.
- Responsive layouts.
- Supabase/PostgreSQL for persistent enquiry storage.

Use a maintainable folder structure.

Create reusable components for:
- Navbar.
- Footer.
- Hero.
- Search panel.
- Venue cards.
- Category cards.
- Filters.
- Testimonials.
- Enquiry form.

Keep sample venue information in a separate data file.

Do not use hardcoded fake API success responses.

Prepare a real backend integration for enquiry submissions using Supabase or an equivalent working API.

Create a booking_enquiries database table with:
- id
- customer_name
- email
- phone
- venue_id
- event_type
- event_date
- guest_count
- additional_requirements
- created_at

Use proper database validation and safe server-side handling.

Do not expose secret keys in frontend code.

## 9. Responsive Design

Ensure excellent rendering on:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

Mobile requirements:
- Responsive navigation.
- Stacked search form.
- Two-column category cards where appropriate.
- Single-column venue cards on smaller screens.
- Readable typography.
- Touch-friendly buttons.
- No horizontal overflow.

## 10. Animation and Interaction

Add subtle and premium animations:
- Hero content fade-in.
- Image zoom on hover.
- Smooth scrolling.
- Scroll reveal.
- Card hover elevation.
- Button transitions.
- Smooth filter interactions.
- Testimonial carousel interaction.

Avoid excessive animations that affect performance.

## 11. Quality Requirements

Do not create a generic template.

The landing page must look polished and professionally art-directed.

Maintain consistent spacing, typography, colour usage, imagery and button styles across all pages.

Use realistic Indian venue sample data with locations such as Mumbai, Pune, Jaipur and Goa.

Make navigation, filters, category cards, venue details and enquiry interactions functional.

Do not leave placeholder buttons or unfinished sections.

Build the landing page first and ensure it looks excellent before expanding the other pages.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fd345686-1c0a-567f-b42f-d544dd6c6906).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
