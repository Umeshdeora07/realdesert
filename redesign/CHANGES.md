# Real Desert Man Camel Safari: homepage redesign, list of changes

This is a **copy** of the homepage, redesigned. The live website
(realdesertmansafarijaisalmer.com) has **not** been changed.

- **To view it online (best):** open the preview link in "Version 4" below, on a phone or a computer.
- **To view it offline:** unzip `real-desert-man-redesign-v4.zip` and open `index.html`
  (`HOW-TO-OPEN.txt` inside explains it). Version 4 looks the same offline as online.
- **For your developer:** the clean source files are `index.html`, `assets/css/style.css`,
  the scripts in `assets/js/` and the rest of the `assets/` folder. Details are at the end of this file.

---

## Version 4 (latest): what's new

**Online preview links** (the same page, use either one):

- https://claude.ai/artifact/31mrnc1QjkVEzgqZh6Z1oj (the same link as before, now showing version 4)
- https://raw.githack.com/Umeshdeora07/realdesert/df48abed25b95b245b5922af291b608f263800ea/redesign/preview.html

The "Redesign preview, not the live site" label is gone from both links. On the
githack link the browser tab now shows the normal site title too.

| What | Details |
|---|---|
| **New hero video: the Golden City by night** | The slideshow of five photos is gone. The first screen is now one video, made from the "Golden City by night" photo you liked: Jaisalmer Fort lit up under the Milky Way. The stars twinkle, the lamps on the fort hill flicker, a shooting star crosses the sky and the camera drifts slowly. It is a 14-second loop with no visible jump, so it plays on and on. Phones get their own upright version, with the Milky Way above the fort. |
| **Cleaner, centred first screen** | In the style of the big international hotel and safari sites (Aman, Six Senses, Singita), the headline and the two buttons now sit centred in the night sky, with the lit fort below. Golden dust still drifts over the video, and on a computer the picture follows the mouse a little. The live Jaisalmer clock stays bottom left. Bottom right shows "Jaisalmer Fort, The Golden City by night" and a pause button. |
| **Royal opening, now at night** | The gold arch still draws itself, but instead of photos flashing inside it, the night sky and the fort fade in inside the arch ("Night falls on the Golden City"). Then the arch opens onto the video. About 5 seconds. |
| **"Where the city ends, the real desert begins": big photos** | The 4 small floating photos are replaced by 3 big ones. First, side by side: the golden walls of Jaisalmer Fort (the city) and a camel cart on a dune ridge (the desert). Then the sunset ride with camels in silhouette, the sunset photo from the old first screen. It starts as a framed picture and opens to the full width of the screen as you scroll. Each photo has a short caption (01 The Golden City, 02 The real desert, 03 Sunset rides). On phones they are full width, one after another. |
| **Faster first screen** | The first screen now loads a 155 KB picture and a 4.4 MB video (4.1 MB on phones), instead of the 5.6 MB fort video plus 5 large photos. Photos and videos that only the old first screen used are removed. |
| **Phone browser bar** | On phones that colour the browser bar (Chrome on Android), it is night blue over the first screen and sand-coloured further down. |
| **Same offline** | The new first screen needs no WebGL, so the zip copy now looks exactly like the online link. |

Tested in Chrome at computer (1440 px, 1280 px, 2560 px wide), tablet (768 px and 1024 px) and phone (390 px) sizes: no errors. The video plays online and from the zip, the pause button works, and people who switch on "reduce motion" see the still night photo without the opening.

### Please also confirm (version 4)

11. **The night video is made from a photo:** the twinkling stars, flickering lamps, shooting star and slow camera move are animated from the "Golden City by night" stock photo; it is not filmed footage. Like the other stock photos it is a placeholder. A real night time-lapse of the fort or of your camp under the stars (a phone on a tripod is enough) would be even better. Send one and I'll fit it in.
12. **Caption facts:** "Sonar Quila, a living fort since 1156" under the fort photo. Jaisalmer Fort is usually dated to 1156; tell me if you prefer other wording.

---

## Version 3: what's new

Version 4 replaces the hero film (the fort video, 5 photos, the sand-wind changes and the chapter bars) and the photos inside the opening arch with the night video. Everything else below is still in the page.

**Version 3 is still online here, to compare (without the preview label):** https://raw.githack.com/Umeshdeora07/realdesert/26d70ef6513a732a67914fe628947e999a4c6039/redesign-v3/preview.html

| What | Details |
|---|---|
| **Royal opening** | The page opens on a deep royal-indigo screen. A gold Rajput arch, like a jharokha window of the fort, draws itself in thin gold lines. Five desert photos flash inside it while "Real Desert Man" and a counter (0 to 100%) appear. Then the arch opens to full screen onto the Golden Fort. It takes about 6 seconds, a little more on slow internet while the fort video loads. Scrolling or tapping speeds up the end. |
| **Golden Fort video first** | The first thing guests see is a drone flight over Jaisalmer Fort (Sonar Quila), made from a 4K clip and colour-graded to a warm gold. Phones get their own upright version, so the fort fills the screen. |
| **Hero film** | After the fort, five sharp full-screen pictures follow like a short film: painted camels, golden dunes, a sunset ride, the Golden City by night and stars over the dunes. Each one moves slowly (zoom and pan), and on a computer the picture follows the mouse a little. |
| **Sand-wind changes** | Each picture changes to the next with a wave of blowing sand that has a glowing gold edge and small sparkles, instead of a plain fade. The hot air shimmers slightly over the dune pictures, and fine golden dust floats across the screen. |
| **Live Jaisalmer clock** | Bottom left of the first screen: the time in Jaisalmer right now and today's sunset time (for example "4:05 pm in Jaisalmer · Sunset 5:52 pm"). After dark it shows "Stars out" and the next sunrise. It is calculated for Jaisalmer, so it is right on every day of the year. |
| **Chapters** | Bottom right: the name of the picture on screen (for example "01 Jaisalmer Fort, the Golden Fort") and six thin gold bars that fill up as the film plays. Click a bar to jump to that picture. |
| **Colours** | I kept your desert colours (they suit a desert safari best) and added antique gold and a deep royal indigo for the opening and the first screen. The "Explore safaris" and "Book now" buttons are now gold. |
| **Sharper photos and video everywhere** | New high-resolution photos (up to 2560 px wide, sharp on big and retina screens) in the "A night in the Thar" timeline (village elder at 3:30 pm, folk musician at 7:30 pm), the Ride / Camp / Celebrate / Explore slider and the enquiry background. The "Silence, stars & sand" oval now opens onto a sharp photo of red dunes under the Milky Way instead of the soft night-sky video. A new aerial of the fort (from a 4K clip) plays in the Rajasthan tours band, and a moving clip of the fort walls plays at the 2:00 pm step. Phones load smaller copies, so the page stays fast. |
| **Kept from version 2** | "A night in the Thar", with the sky changing from afternoon to sunset, night and dawn as you scroll, works exactly as before. |
| **Cleaner first screen** | The floating WhatsApp button (computers) now appears once you scroll past the first screen, which has its own WhatsApp button. The Call / WhatsApp / Enquire bar (phones) waits until the opening has finished, so it doesn't cover it. |

Tested in Chrome on a computer (1440 px) and a phone size (390 px): no errors. People who switch on "reduce motion" get no opening and calm picture changes. On computers or phones without WebGL, the pictures change with a simple wipe.

### Please also confirm (version 3)

9. **Stock photos and videos:** the hero film and the new photos are free stock photos and videos from Unsplash and Pexels (Jaisalmer, the Thar and desert camels). They are placeholders, and some may not have been taken in Jaisalmer. Your own photos of your camels, camp and guests, at least 2500 px wide, would be better. Send them and I'll fit them in.
10. **Opening animation:** it plays every time the page loads (about 6 seconds). On the real site I suggest playing it once per visit and skipping it when a guest comes back from another page. Tell me if you agree.

---

## Version 2: what's new

Everything below is still in the page, except the camel hero video, the old loading screen and the night-sky oval video (replaced in version 3) and the floating photos around the intro (replaced in version 4 by big photos).

**Version 2 is still online here, to compare (without the preview label):** https://raw.githack.com/Umeshdeora07/realdesert/283c26b213674c7a56f63c778b099ad596c59f81/redesign-v2/preview.html

| What | Details |
|---|---|
| **New hero video** | A 12-second cinematic loop of camels crossing the dunes, camel feet in the sand ripples and a caravan on a dune ridge. All three clips share one warm colour grade, and the end flows back into the start so you never see a jump. It also zooms in and out very slowly, so the first screen keeps moving like an animation. |
| **Less text on the first screen** | Only the headline "The real Thar. *Not a tourist show.*" and two buttons sit over the video. The long paragraph is gone, and the quick-booking bar moved into a slim strip just below the video (desktop). |
| **Modern colour theme** | "Golden City at night": sandstone white, midnight indigo for the dark sections (instead of brown), saffron/terracotta buttons and gold highlights. Text colours pass WCAG AA contrast. |
| **Stronger intro animation** | The video opens like a window as the loading screen wipes away, then the headline letters rise one by one with a slight tilt. As you scroll down, the video shrinks into a rounded frame. |
| **Floating photos** | 4 new Jaisalmer photos (decorated camel, the fort with birds, a haveli street, resting camels) float around the intro text. They move at different speeds when you scroll and follow the mouse slightly (desktop). |
| **NEW: "A night in the Thar"** | The overnight safari hour by hour, from 2:00 pm pickup to 11:00 am drop-off, in 8 steps. On desktop the page pins and the steps slide sideways while the **background sky changes with the time of day**: sand, then golden, sunset orange, dusk purple, a starry night with a rising moon, a pink dawn and morning. A big clock shows the time of the step you are looking at. On phones it becomes a vertical story with the same colours. |
| **NEW: Safari finder** | 3 quick questions (time, who's coming, what matters most) suggest the right package with its photo, time and price, then send it to Sawai Dan on WhatsApp in one tap. |
| **Night-sky oval** | The "Silence, stars & sand" oval now opens onto a moving Milky Way night-sky video instead of a still photo. |
| **NEW: "Tourist dune point, or the real Thar?"** | A drag slider compares a crowded tourist dune point (jeeps, crowds) with an empty dune with just a cameleer and his camel. It wiggles once by itself so people know they can drag it. |
| **Small touches** | A thin saffron progress line at the top of the page, a subtle film-grain texture, a 3D tilt and light glint on the safari cards (desktop), and a shorter intro paragraph. |

Tested in Chrome on desktop (1440 px) and phone (390 px) sizes: no errors. All links, the finder and the WhatsApp buttons work.

### Please also confirm (version 2)

7. **"A night in the Thar" times:** 2:00 pm pickup, 3:30 pm village, 4:30 pm camel ride, 6:15 pm sunset, 7:30 pm folk music and dinner, 10:00 pm sleep on the dunes (or in camp), 6:30 am sunrise and chai, 11:00 am drop-off. These follow your Overnight Camel Safari (2 pm to 11 am) and your photos, but the exact times are my estimate. Please correct anything that differs.
8. **Safari finder suggestions:** for example "one night + comfort" suggests Luxury Overnight Camping, and "two nights + culture" suggests Real Desert Adventure with Village Tour. Tell me if Sawai Dan would recommend differently.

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
| **Royal opening (version 4):** a gold Rajput arch draws itself, the night sky and the fort fade in inside it while a counter runs to 100%, then the arch opens to full screen | Page load |
| **Night film (version 4):** Jaisalmer Fort under the Milky Way with twinkling stars, flickering lamps, a shooting star, drifting golden dust and a slow camera; the headline letters rise one by one | Top of page |
| **Photos that open up (version 4):** the fort and desert photos open like curtains and drift as you scroll; the sunset grows from a framed picture to the full width of the screen | "Where the city ends" |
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

1. **Hero:** banner slider → royal arch opening and a full-screen night video of Jaisalmer Fort under the Milky Way, with the headline "The real Thar. *Not a tourist show.*" and buttons for safaris and WhatsApp centred in the sky, a live Jaisalmer clock with today's sunset, and a pause button. Just below it, a **quick booking bar** (date, guests, experience → sends a WhatsApp message).
2. **Stats:** 6 numbers, some conflicting → 4 consistent numbers plus 4 badges (Travellers' Choice 2024, Ministry of Tourism, TripAdvisor, Google).
3. **Intro:** a long paragraph with the eastern/western mistake → a short, corrected introduction, followed by 3 big photos: the fort and the desert side by side, then a sunset ride that opens to full width.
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

- **Your own photos** from the current site (logo, Sawai Dan, Dr. Charan, all package, room, tour and car photos, badges and signature), converted to fast-loading WebP. In version 3 the "night in the Thar" timeline uses sharper stock photos at 3:30 pm and 7:30 pm instead of your village and folk-music photos, which were too small to look sharp at full size. Send larger originals and I'll put yours back.
- **Free stock videos** (Pexels License and Mixkit Stock Video Free License: free for commercial use, no credit required):
  - Rajasthan tours band, from Pexels: "Aerial drone view of Jaisalmer Fort, India", pexels.com/video/aerial-drone-view-of-jaisalmer-fort-india-36767565/
  - "A night in the Thar", 2:00 pm, from Pexels: "Majestic view of Jaisalmer Fort in daylight", pexels.com/video/majestic-view-of-jaisalmer-fort-in-daylight-37092100/
  - Tourist dune point (compare slider), a still from Pexels: "Camel caravan at sunset in Rajasthan desert", pexels.com/video/camel-caravan-at-sunset-in-rajasthan-desert-38991317/
  - "A night in the Thar", 10:00 pm, from Mixkit: "Starry night in the desert" (mixkit.co clip 46119).
  - All videos are colour-graded to one warm desert look, shortened and compressed for the web, with no sound.
- **Free photos from Unsplash** (Unsplash License: free for commercial use, credit appreciated but not required). Where no name is given, the photographer is named on the linked page.
  - Version 4:
    - Hero night video: animated from "The Golden City by night" (unsplash.com/photos/Mn-3P_jMAbU). The video and its still poster are made from this one photo; the twinkling stars, lamp flicker, shooting star and camera move are added.
    - The Golden City (fort walls): unsplash.com/photos/L0CXfc_PE_w
    - The real desert (camel cart on a dune): unsplash.com/photos/T1uwEuKYmZU
    - Sunset rides: Mehdi El marouazi (unsplash.com/photos/Rm2y2Lmx89o), with a closer crop on phones
  - Version 3, still used:
    - Village elder (3:30 pm): Vardan Sharma (unsplash.com/photos/ejb7mCeWO0o)
    - Folk musician (7:30 pm): RUBENSTEIN REBELLO (unsplash.com/photos/qOgRn1DC8ks)
    - Experiences slider: Ride, Meghna Rawat (unsplash.com/photos/tNxbVY83AfU); Camp, Bernd Dittrich (unsplash.com/photos/h1zE_xLhsXg); Celebrate, Anil Reddy (unsplash.com/photos/FDs7pSs_wqE); Explore, Rohit Dey (unsplash.com/photos/ErMX1_R_OUs)
    - Red dunes under the Milky Way (oval): Sergey Pesterev (unsplash.com/photos/XaidrBZfEwU)
    - Riders at dusk (enquiry background): Ryan Cheng (unsplash.com/photos/EnvfrlmAxfg)
  - From version 2, still used (all taken in Jaisalmer or the Thar):
    - Camel rider at sunset: Sumit Kr Sau (unsplash.com/photos/DmK8oBcHLck)
    - Riders on the dunes: Oren Yomtov (unsplash.com/photos/FAcfTXBw95s)
    - Dunes at sunset: Arshla Jindal (unsplash.com/photos/5QMujm4KJPA)
    - Three camels resting: Hardik Moradiya (unsplash.com/photos/2E5b80ReS7A)
    - Cameleer on an empty dune: Shravan K Acharya (unsplash.com/photos/vFvfgCnrW4A)
- **Tip:** a 15–20 second video of **your own** camels and camp at sunset, or a drone shot of your camp, would make the hero even more personal. Send one and I'll grade it to match and use it in the page.

## 7. For the developer (technical notes)

- **Files:** `index.html`, `assets/css/style.css`, `assets/js/hero.js` (version 4: royal opening, night video with pause button, golden dust, mouse parallax, live clock), `assets/js/main.js` (core animations), `assets/js/enhance.js` (timeline, finder, compare slider, the big intro photos, card tilt), images in `assets/img/` (WebP; hero posters in `assets/img/hero/`, intro photos in `assets/img/intro/`), videos in `assets/video/` (H.264 MP4, no sound).
- **Videos:** hero night video 4.4 MB (1920×1080, computers) or 4.1 MB (1080×1920, phones and upright tablets: the page picks one by screen shape and switches if the screen is turned), 14 s, 24 fps, seamless loop; tours band fort 5.1 MB, fort walls 1.0 MB, night sky 1.6 MB. Only the hero video loads at the start; the others load when you scroll near them.
- **Hero video:** one `<video>` (muted, looping, playsinline) over a WebP poster that is its exact first frame, so the change from picture to video can't be seen. It pauses when the hero is off screen, when the tab is hidden, or with the pause button (WCAG 2.2.2). With "reduce motion" on, only the poster shows. No WebGL any more, so it also works when the page is opened from a file.
- **Opening:** plays on every page load: at least 2.5 s of loading animation (it waits up to 6 s for the poster), then a 2.6 s reveal that scroll, touch or a key speeds up. A 9-second safety timer shows the page if loading gets stuck. For the real site, consider playing it once per visit with `sessionStorage`.
- **Clock:** sunrise and sunset come from the NOAA formula for Jaisalmer (26.92° N, 70.91° E, IST), worked out in the browser and updated every 20 seconds.
- **Libraries** (in `assets/js/vendor/`, no CDN needed): GSAP 3.15.1 with ScrollTrigger and SplitText (free under the GSAP Standard License) and Lenis 1.3.30 for smooth scrolling (MIT).
- **Links** to other pages use the live site's full URLs so the copy works by itself. On the real site they can become relative links.
- **Packages are hard-coded** in this copy. The live site renders them from its CMS, so the developer should connect the new card design to the same data.
- **Forms** send a pre-filled WhatsApp message. If you also want the email/CRM entry, point the form to the current form handler as well.
- **Speed:** images are lazy-loaded with fixed sizes (no layout jumps), the fort video only loads when you scroll to it, and only 2 font families load.
- **SEO:** the same title, description and keywords; one H1; a TravelAgency schema (business name, address, phone, social profiles) added for Google.
- **Accessibility:** keyboard-friendly menu, slider, tabs and FAQ; a "Skip to content" link; alt text on images; good colour contrast; and reduced-motion support.
- **Preview copies:** `python3 tools/build_share_page.py` rebuilds `preview.html` (the online preview: the same page with a noindex tag, so search engines skip it). Versions 2 and 3 are kept in the `redesign-v2/` and `redesign-v3/` folders at the top of the repository; `python3 tools/build_share_page.py ../redesign-v3` (or `../redesign-v2`) rebuilds their previews. `python3 tools/build_preview.py` still makes a single self-contained file, but with all the videos and photos it is about 28 MB, so the link or the zip is easier to share.
