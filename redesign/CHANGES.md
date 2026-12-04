# Real Desert Man Camel Safari: homepage redesign, list of changes

This is a **copy** of the homepage, redesigned. The live website
(realdesertmansafarijaisalmer.com) has **not** been changed.

- **To view it:** open `preview/real-desert-man-homepage-preview.html` in any browser.
  It is one file with all photos, videos, styles and animations inside it.
- **To see the animations without opening it:** watch `preview/animation-walkthrough-desktop.mp4`.
- **For your developer:** the clean source files are `index.html`, `assets/css/style.css`,
  `assets/js/main.js` and the `assets/` folder. Details are at the end of this file.

---

## 1. Mistakes fixed on the current site

| # | On the live site now | In the new copy |
|---|---|---|
| 1 | Every guest review shows the date **"04 Dec 2026"** (today's date, so the dates look broken). | Dates removed. Each review shows the guest's name only. |
| 2 | **"3000+ 5 star reviews on TripAdvisor"** in one place and **"Excellent 2,645 reviews on TripAdvisor"** in another. | One number everywhere: **2,645 TripAdvisor reviews** *(please confirm, see section 2)*. |
| 3 | **"21000+ guests hosted"** and also **"Trusted by over 1 million travelers"**. | Only **21,000+ guests hosted**. The "1 million" claim is removed. |
| 4 | "The **eastern** side of Rajasthan is home to... Jaisalmer". | "Jaisalmer rises from the Thar Desert in **western** Rajasthan". |
| 5 | Sonar Quila is "the **only** living fort in the world". | "one of the world's **few** living forts" (Carcassonne in France and others are also lived in). |
| 6 | The owner is **Sawai Dan** everywhere, but the haveli section says **"Sawai Singh"** carried the dream. | The haveli text now says "our family carried a quiet dream" *(please confirm the right name)*. |
| 7 | The Rising Haveli opened in **"December 2025"** in one paragraph and **"January 2026"** in the next. | Shown as **"Newly opened"** with no date *(please confirm the right date and we'll add it)*. |
| 8 | FAQ says a safari costs "from ₹700 ... up to ₹3500 or more", but your own packages go up to ₹9,400. | FAQ now quotes your real prices: from ₹2,500 + tax up to ₹9,400 + tax. |
| 9 | 6 font families are loaded (Cormorant Garamond, Jost, Cormorant, EB Garamond, Poppins, Urbanist). | **2 font families only**: Cormorant Garamond (headings) and Jost (text). Both were already on your site. Faster and more consistent. |
| 10 | Heading "Being at the top can be isolating (We have become accustomed to it)" can read as arrogant. | Replaced by the awards in a clean trust bar and the "Why travel with us" list. |
| 11 | The homepage is very long: all 12 safaris, 6 tours, 20 FAQs and 25 reviews in one column. | Shorter: safaris have filter tabs and a "Show all 12" button, tours and reviews scroll sideways, and there are 6 key FAQs with a link to the full FAQ page. |

## 2. Please confirm before going live

1. **TripAdvisor review count:** 2,645 (taken from the badge text on your site). Tell me the current number.
2. **Google and Trustpilot:** the live site says 1500+ Google and 500+ Trustpilot five-star reviews. I left these counts out because they could not be checked. Send the current numbers if you want them shown.
3. **Haveli:** whose dream was it, Sawai Dan or Sawai Singh? Did it open in December 2025 or January 2026?
4. **Package cost:** is it **per person** or **per booking**? The live site does not say. I kept "Package cost ₹X + tax" exactly as now.
5. **Footer credit:** the live site says "Design by Indian E Space". I left it out of the copy. Tell me if it should stay.
6. **Phone numbers:** +91 87694 24955 is the main Call/WhatsApp number everywhere. +91 96498 65500 is used for The Rising Haveli bookings (as on your site).

## 3. New look

- **Colours:** warm sand background, deep brown text, terracotta orange buttons, and gold accents on dark "night sky" sections. The colours come from your camel and sunset photos.
- **Type:** large elegant serif headings with *italic* highlights, and clean light text.
- **Layout:** lots of space, big photos and video, one clear message per section, like the vineyard.co.za reference.
- **Header:** logo in the centre, menu on the left, WhatsApp number and "Book now" on the right. It is see-through over the video, turns solid after the first screen, hides when scrolling down and comes back when scrolling up.
- **Full-screen menu:** big serif links, with all the other pages (About, Camel welfare, Gallery, Blog, Offers...) on the side.
- **Phone:** a fixed bottom bar with **Call | WhatsApp | Enquire** always visible.
- **WhatsApp everywhere:** every safari card has a WhatsApp button that sends that package's name, and a WhatsApp button floats on desktop.

## 4. Animations added (vineyard.co.za style)

| Animation | Where |
|---|---|
| **Loading screen:** your logo fades in, a thin line fills, then the screen wipes up to show the site | Page load |
| **Video hero** that slowly settles in, with headline lines sliding up out of a mask | Top of page |
| **Smooth scrolling** (the soft, gliding scroll vineyard.co.za uses) | Whole page |
| **Headline reveals:** every big heading slides up line by line as it comes into view | All sections |
| **Words light up** one by one as you scroll | Intro paragraph |
| **Image curtain reveal**, then a gentle zoom-out | Sawai Dan portrait, haveli photo |
| **Parallax:** photos move slightly slower than the page | Portrait, enquiry background, fort video |
| **Number counters** count up (25+, 21,000+, 2,645, 30+) | Trust bar |
| **Moving text strip** that speeds up when you scroll fast | "Camel safari ✦ Desert camping ✦ ..." |
| **Big-word slider** (like vineyard's Sleep / Eat / Meet): Ride, Camp, Celebrate, Explore, Stay. Drag, swipe or use the arrows | Experiences |
| **Oval that opens to full screen** as you scroll, the same effect as vineyard's "A place to wander" | "Silence, stars & sand" |
| **Pinned heading:** the title stays still while the 8 reasons scroll past | Why travel with us |
| **Photo cross-fade** when you change room tabs | The Rising Haveli |
| **Drag-to-scroll** rows of cards | Rajasthan tours, guest reviews |
| **Custom cursor:** a small dot that grows into "Drag" / "View" over sliders and cards (desktop only) | Whole page |
| **Magnetic buttons** that lean toward the mouse | Main buttons |
| **Smooth accordion** | FAQ |
| **Huge "Real Desert Man" wordmark** rising at the bottom | Footer |

People who switch on "reduce motion" on their phone or computer get a calm version with no movement. If animations fail to load, everything is still shown.

## 5. Section by section (old → new)

1. **Hero:** banner slider → full-screen desert video, headline "The real Thar. *Not a tourist show.*", buttons for safaris and WhatsApp, and a **quick booking bar** (date, guests, experience → sends a WhatsApp message).
2. **Stats:** 6 numbers, some conflicting → 4 consistent numbers plus 4 badges (Travellers' Choice 2024, Ministry of Tourism, TripAdvisor, Google).
3. **Intro:** a long paragraph with the eastern/western mistake → a short, corrected introduction.
4. **Sawai Dan:** kept his own words, with the portrait in an arch frame (like a Rajasthani jharokha), his signature, call/WhatsApp buttons, and Dr. L.D. Charan's note on special privileges for doctors and armed forces.
5. **Experiences slider:** new.
6. **Safaris:** all 12 packages with **the same prices, durations and links** as now, plus filter tabs (A few hours / One night / Two nights / New Year).
7. **"Silence, stars & sand":** new section for your non-touristic, offbeat routes, linking to the private safari page.
8. **Why travel with us:** your 8 reasons kept, wording tightened.
9. **The Rising Haveli:** 3 room tabs with photos, a "Safari + Stay quote" button (WhatsApp to +91 96498 65500) and the facts (3 room types, rooftop fort-view dining, walk to the fort).
10. **Rajasthan tours:** a band with an aerial video of Jaisalmer Fort, then the 6 tour packages in a sideways-scrolling row.
11. **Car rental:** the 4 vehicles with passenger numbers, plus the 4 promises with proper icons instead of emojis.
12. **Reviews:** 7 short excerpts in the guests' own words, a link to all reviews on TripAdvisor, and a link to guest videos on YouTube.
13. **FAQ:** 6 key questions, with links to the full FAQ page and to WhatsApp.
14. **Enquiry form:** the same fields as your current pop-up form (name, phone, email, city, dates, adults, children, message). It now opens WhatsApp with everything filled in.
15. **Footer:** address, both phones, email, all social links (Facebook, Instagram, YouTube, X, TripAdvisor), links grouped as Safaris / Travel / About / Contact, and the legal pages.

## 6. Photos and videos used

- **Your own photos** from the current site (logo, Sawai Dan, Dr. Charan, all package, room, tour and car photos, badges and signature), converted to fast-loading WebP.
- **2 free stock videos from Pexels** (free for commercial use, no credit required):
  - Hero: empty Thar desert at dusk, drone footage: pexels.com/video/drone-footage-of-a-desert-4797159/
  - Tours band: aerial view of Jaisalmer Fort: pexels.com/video/majestic-aerial-view-of-jaisalmer-fort-india-36767561/
- **Tip:** a 15–20 second video of **your own** camels or camp at sunset would make the hero even stronger. Send one and I'll swap it in.

## 7. For the developer (technical notes)

- **Files:** `index.html`, `assets/css/style.css`, `assets/js/main.js`, images in `assets/img/` (WebP), videos in `assets/video/` (H.264 MP4: hero 1.1 MB, fort 2.6 MB).
- **Libraries** (in `assets/js/vendor/`, no CDN needed): GSAP 3.15.1 with ScrollTrigger and SplitText (free under the GSAP Standard License) and Lenis 1.3.30 for smooth scrolling (MIT).
- **Links** to other pages use the live site's full URLs so the copy works by itself. On the real site they can become relative links.
- **Packages are hard-coded** in this copy. The live site renders them from its CMS, so the developer should connect the new card design to the same data.
- **Forms** send a pre-filled WhatsApp message. If you also want the email/CRM entry, point the form to the current form handler as well.
- **Speed:** images are lazy-loaded with fixed sizes (no layout jumps), the fort video only loads when you scroll to it, and only 2 font families load.
- **SEO:** the same title, description and keywords; one H1; a TravelAgency schema (business name, address, phone, social profiles) added for Google.
- **Accessibility:** keyboard-friendly menu, slider, tabs and FAQ; a "Skip to content" link; alt text on images; good colour contrast; and reduced-motion support.
- **Single-file preview:** `python3 tools/build_preview.py` rebuilds `preview/real-desert-man-homepage-preview.html` after any change.
