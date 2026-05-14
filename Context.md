# Abhijeet Foundation — Website Build Brief
> **For Claude Code** | Static Website | Domain: `abhijeetfoundation.org`

---

## 🧭 Project Overview

Build a **world-class, emotionally resonant, fully static NGO website** for **Abhijeet Foundation** — a globally recognized education NGO that has touched millions of lives and received billions in donations from individuals, corporations, and governments.

The tone should be **warm, credible, urgent, and hopeful** — like a TED talk meets a movement. This is not a generic charity site. It must feel like the *Gates Foundation meets Teach For India* in design and gravitas.

**Design Direction:** Refined editorial — think *National Geographic meets UNICEF's annual report*. Rich photography placeholders, bold typography, generous whitespace, deep navy/saffron/white color palette (evoking India's flag and trust). Use Google Fonts: `Playfair Display` for headings, `Source Sans 3` for body.

---

## 🏗️ Tech Stack & Constraints

| Concern | Decision |
|---|---|
| Framework | **Pure HTML5 + CSS3 + Vanilla JS** (zero build step, zero dependencies) |
| Deployment | **GitHub Pages** (free, forever) |
| Forms | **Formspree** (free tier — handles contact/volunteer forms, no backend needed) |
| Donations | **Razorpay Payment Button** (embed via script tag, works on static sites) |
| Animations | CSS keyframes + Intersection Observer API (no libraries) |
| Images | Unsplash embed URLs (free, no copyright issues — children/classroom themes) |
| Icons | Heroicons SVG inline (no CDN needed) |
| Fonts | Google Fonts CDN |

**All pages must be in a single `index.html`** with smooth scroll navigation (SPA-like feel without a framework). One CSS file (`style.css`), one JS file (`main.js`).

---

## 📁 File Structure

```
abhijeet-foundation/
├── index.html          ← Single page app (all sections)
├── style.css           ← All styles
├── main.js             ← All JS (scroll, animations, nav, counters)
├── CNAME               ← Contains: abhijeetfoundation.org
├── .nojekyll           ← Empty file (prevents Jekyll processing)
├── favicon.ico         ← Use emoji favicon technique
└── README.md           ← Deployment instructions
```

---

## 🎨 Brand Identity

```
Foundation Name: Abhijeet Foundation
Tagline: "Every Child. Every Chance. Every Future."
Sub-tagline: "Educating India. Inspiring the World."

Colors:
  --navy:    #0B1F3A   (primary dark)
  --saffron: #FF9933   (India saffron — CTAs, accents)
  --gold:    #F5A623   (warmth, hope)
  --cream:   #FDF8F0   (section backgrounds)
  --white:   #FFFFFF
  --text:    #2D3748

Fonts:
  Headings: 'Playfair Display', serif
  Body: 'Source Sans 3', sans-serif
  Stats: 'Space Grotesk', monospace-feel
```

---

## 📄 Page Sections (All in index.html, smooth scroll)

### 1. 🔝 Navigation Bar (Sticky)
- Logo left: "Abhijeet Foundation" with small lotus/lamp SVG icon
- Nav links: Home · Mission · Impact · Students · Initiatives · Gallery · Contact
- **"Donate Now" CTA button** — saffron/gold, prominent top-right
- Mobile hamburger menu
- Shrinks on scroll (CSS class toggle)

---

### 2. 🎯 Hero / Landing Section (`#home`)

**Full-viewport hero** with:
- Background: High-quality Unsplash image of Indian children in classroom (use: `https://images.unsplash.com/photo-1594708767771-a5bcc1a7eb68?w=1600`)
- Dark overlay (navy 60% opacity)
- Centered text:
  ```
  ABHIJEET FOUNDATION
  ───────────────────
  Every Child. Every Chance. Every Future.
  
  We've transformed 1,00,000+ lives across 28 states.
  Join us in building India's brightest generation.
  ```
- Two CTAs: `[Donate Now]` (saffron) and `[See Our Impact]` (outline white)
- Scroll-down animated arrow

**Why Donate — 3 Cards below hero** (cream background):
```
💡 Education Changes Everything
   67 million children in India lack access to quality education.
   Your ₹500/month = 1 year of learning for a child.

🌍 Global Impact, Local Heart
   From Assam to Zimbabwe, our model is replicated worldwide.
   Trusted by UNICEF, Gates Foundation & Govt of India.

🔒 100% Transparent
   Every rupee tracked. Annual audits by Big 4 firms.
   80G certified. FCRA approved. CSR eligible.
```

---

### 3. 📊 Impact Numbers Section (`#impact`)

**Animated counter section** — numbers count up when scrolled into view.

| Stat | Number |
|---|---|
| Students Educated | 1,00,000+ |
| Villages Reached | 4,200+ |
| States Active | 28 |
| Scholarships Given | 18,500+ |
| Teachers Trained | 12,000+ |
| Years of Service | 15+ |
| Funds Raised | ₹2,400 Cr+ |
| Countries Inspired | 23 |

Use CSS counter animation via Intersection Observer. Large bold numerals in saffron, labels in navy.

---

### 4. 🎯 Mission & Vision Section (`#mission`)

**Two-column layout:**

**Left:** Image of founder/mentor figure (Unsplash placeholder)

**Right:**
```
Our Mission
───────────
To ensure every child in India — regardless of caste, gender,
geography, or economic background — receives a world-class
education that unlocks their fullest potential.

Our Vision
───────────
An India where no child is left behind. A world where education
is the great equalizer. We don't just build classrooms —
we build futures, communities, and a generation of changemakers.

Where Your Money Goes
─────────────────────
📚 42% — Scholarships & School Fees
🏫 28% — Infrastructure & Digital Labs
👩‍🏫 18% — Teacher Training Programs
🍱  8% — Mid-Day Meals & Nutrition
⚙️  4% — Operations & Administration
```

Include a donut chart (pure CSS/SVG) showing fund allocation.

---

### 5. 🏆 Initiatives & Events Section (`#initiatives`)

**Card grid layout** — 3 columns desktop, 1 mobile. Each card: icon, title, description, year badge.

```
1. PROJECT AKASH (2018–ongoing)
   Digital learning labs in 500+ rural schools.
   Tablets, internet, and trained e-tutors.

2. NANHI UDAAN — Girl Child Scholarships (2012–ongoing)
   Full scholarships for 8,000+ girls from Class 1 to graduation.
   Zero dropout guarantee program.

3. BRIDGE CAMPS (2019–ongoing)
   6-week summer camps for out-of-school children.
   Re-integrated 22,000 dropouts back into formal education.

4. TEACH FORWARD FELLOWSHIP (2020–ongoing)
   Training 1,000 passionate graduates as community teachers.
   2-year fellowship with stipend in underserved areas.

5. ABHIJEET TECH LAB (2022–ongoing)
   Coding, robotics, and AI literacy for government school students.
   15,000 students trained in computational thinking.

6. ANNUAL KNOWLEDGE MARATHON (Every Jan 26)
   National quiz, debate, and art competition.
   4,00,000+ participants across India each year.

7. MENTAL WELLNESS IN SCHOOLS (2023–ongoing)
   Trained counselors in 300+ schools.
   Safe spaces for children's emotional growth.

8. GREEN SCHOOL INITIATIVE (2021–ongoing)
   Planted 50,000 trees. 200 eco-clubs across schools.
   Linking education with environmental responsibility.

9. PARENT LITERACY CIRCLES (2017–ongoing)
   Evening classes for parents of enrolled students.
   75,000 parents now literate or digitally capable.

10. GLOBAL PARTNER SCHOOLS (2023–ongoing)
    Pen-pal and video exchange programs with schools in 23 countries.
    Breaking barriers, building global citizens.
```

---

### 6. 🌟 Testimonials Section (`#testimonials`)

**Auto-scrolling carousel** (CSS scroll-snap + JS auto-advance, 5-second interval).

Featured testimonials (3 displayed at once on desktop):

```javascript
testimonials = [
  {
    name: "Rajiv Menon",
    role: "IIT Bombay Graduate, 2023",
    text: "I was born in a one-room home in rural Tamil Nadu. Abhijeet Foundation paid for my coaching, my books, and believed in me when no one else did. Today I'm an engineer. They didn't just fund my education — they funded my identity.",
    avatar: "RM"
  },
  {
    name: "Sarah Mitchell",
    role: "Donor, UK — since 2017",
    text: "I donate to many causes globally, but Abhijeet Foundation is different. The transparency reports, the direct calls with field staff, the photos of children I've sponsored — it feels like family. My ₹2,000/month is doing more here than anywhere else.",
    avatar: "SM"
  },
  {
    name: "Priya Nair",
    role: "Teach Forward Fellow, Kerala",
    text: "The fellowship changed who I am. I was a corporate recruit heading to Bangalore. I chose the Fellowship instead. Two years later, I've watched 40 kids learn to read for the first time. No salary could have given me this.",
    avatar: "PN"
  },
  {
    name: "Arjun Sharma",
    role: "UPSC Topper, AIR 34, 2024",
    text: "Abhijeet Foundation's UPSC Scholarship program is the reason I could afford to prepare for 3 years without a job. They funded my hostel, my books, my mock test series. I owe my IAS badge to this foundation.",
    avatar: "AS"
  },
  {
    name: "Amara Diallo",
    role: "UNICEF Partnership Coordinator",
    text: "We've partnered with dozens of Indian NGOs. Abhijeet Foundation is exceptional in one regard: execution. Their ground truth matches their reports. In our industry, that's rare and it's everything.",
    avatar: "AD"
  },
  {
    name: "Meera Krishnaswamy",
    role: "CSR Head, Infosys Foundation",
    text: "When our CSR board reviewed 200 NGOs for our flagship education partnership, Abhijeet Foundation stood out for governance, scale, and heart. Three years of partnership — and we've renewed every single year.",
    avatar: "MK"
  }
]
```

---

### 7. 👨‍🎓 Students Wall of Gratitude (`#students`)

**100+ student cards in a masonry/grid layout** with search/filter by state.

Each card:
```
[Initials Avatar] | Name | Location | Year | Program | 1-line quote
```

**Full student list (generate 107 students — 70% Indian names, 30% international):**

```
INDIAN STUDENTS (75 names):
Aarav Sharma, Delhi — Project Akash, 2022
Priya Patel, Gujarat — Nanhi Udaan, 2021
Rohan Mehta, Maharashtra — Teach Forward, 2023
Ananya Krishnan, Tamil Nadu — Bridge Camps, 2020
Vikram Singh, Rajasthan — Tech Lab, 2023
Sneha Iyer, Karnataka — Nanhi Udaan, 2022
Arjun Verma, UP — UPSC Scholarship, 2024
Kavya Nair, Kerala — Knowledge Marathon Winner, 2023
Deepak Yadav, Bihar — Bridge Camps, 2021
Pooja Gupta, MP — Nanhi Udaan, 2020
Rahul Bose, West Bengal — Teach Forward, 2022
Aishwarya Reddy, Telangana — Tech Lab, 2023
Siddharth Joshi, Gujarat — Project Akash, 2021
Lakshmi Pillai, Tamil Nadu — Nanhi Udaan, 2019
Nikhil Patil, Maharashtra — UPSC Scholarship, 2023
Divya Choudhary, Haryana — Bridge Camps, 2022
Amit Kumar, Jharkhand — Project Akash, 2020
Ritu Sharma, Punjab — Nanhi Udaan, 2021
Kartik Mishra, UP — Tech Lab, 2022
Sunita Devi, Bihar — Parent Literacy, 2021
Manish Tiwari, Chhattisgarh — Bridge Camps, 2020
Geeta Rani, Odisha — Nanhi Udaan, 2022
Suresh Babu, Andhra Pradesh — Project Akash, 2021
Nandita Roy, West Bengal — Knowledge Marathon, 2023
Ravi Shankar, Tamil Nadu — Teach Forward, 2022
Meena Kumari, Rajasthan — Nanhi Udaan, 2020
Vishal Thakur, HP — Project Akash, 2023
Poonam Yadav, Haryana — Bridge Camps, 2021
Sanjay Gohil, Gujarat — Tech Lab, 2022
Rekha Pillai, Kerala — Nanhi Udaan, 2021
Arun Nair, Kerala — UPSC Scholarship, 2023
Bhavna Desai, Maharashtra — Project Akash, 2020
Kiran Malhotra, Delhi — Teach Forward, 2022
Swati Pandey, UP — Nanhi Udaan, 2021
Tarun Khanna, Punjab — Tech Lab, 2023
Usha Devi, MP — Parent Literacy, 2022
Varun Kapoor, Delhi — Knowledge Marathon, 2022
Wajida Shaikh, Maharashtra — Nanhi Udaan, 2020
Yashvardhan Singh, Rajasthan — Bridge Camps, 2021
Zara Siddiqui, UP — Project Akash, 2023
Abhinav Sahu, Odisha — Tech Lab, 2022
Brinda Menon, Tamil Nadu — Nanhi Udaan, 2021
Chirag Shah, Gujarat — UPSC Scholarship, 2023
Deepika Rawat, Uttarakhand — Nanhi Udaan, 2020
Eshan Gupta, Delhi — Project Akash, 2021
Farida Bano, UP — Nanhi Udaan, 2022
Gaurav Nandwani, Sindh heritage/MH — Tech Lab, 2023
Heena Saini, Rajasthan — Bridge Camps, 2021
Imran Khan, Maharashtra — Project Akash, 2022
Jhanvi Trivedi, Gujarat — Knowledge Marathon, 2023
Kalyan Mukherjee, WB — Teach Forward, 2022
Lata Bhosale, Maharashtra — Nanhi Udaan, 2021
Mihir Desai, Gujarat — Tech Lab, 2022
Namita Garg, Delhi — UPSC Scholarship, 2023
Omkar Patil, Maharashtra — Project Akash, 2020
Pallavi Shinde, Maharashtra — Nanhi Udaan, 2021
Qasim Ali, UP — Bridge Camps, 2022
Radha Kumari, Bihar — Nanhi Udaan, 2020
Supriya Hegde, Karnataka — Tech Lab, 2023
Tejas Kulkarni, Maharashtra — Knowledge Marathon, 2022
Uma Devi, Tamil Nadu — Nanhi Udaan, 2021
Vikas Rathore, Rajasthan — Teach Forward, 2022
Wasim Sheikh, WB — Project Akash, 2021
Xeniya Ansari, Delhi — Tech Lab, 2023
Yasmin Shaikh, Maharashtra — Nanhi Udaan, 2022
Zuber Patel, Gujarat — Bridge Camps, 2021
Asha Nair, Kerala — UPSC Scholarship, 2024
Babu Lal, Rajasthan — Parent Literacy, 2021
Chandrika Reddy, AP — Nanhi Udaan, 2020
Dhanraj Bhil, Rajasthan — Bridge Camps, 2022
Ekta Jain, MP — Tech Lab, 2023
Fatima Malik, UP — Nanhi Udaan, 2021
Girish Tiwary, Bihar — Project Akash, 2022
Hema Sharma, Haryana — Knowledge Marathon, 2023

INTERNATIONAL STUDENTS (32 names):
Amara Diallo, Senegal — Global Partner Schools, 2022
Ben Okafor, Nigeria — Global Partner Schools, 2021
Clara Müller, Germany — Exchange Fellow, 2023
David Osei, Ghana — Global Partner Schools, 2022
Elena Popescu, Romania — Teach Forward (intern), 2023
Fatou Camara, Guinea — Global Partner Schools, 2021
George Asante, Ghana — Global Partner Schools, 2022
Hannah Schmidt, Austria — Research Fellow, 2023
Ibrahim Al-Rashid, Jordan — Global Partner Schools, 2022
Jenna Williams, USA — Volunteer, 2021
Kofi Mensah, Ghana — Global Partner Schools, 2023
Lena Andersen, Denmark — Exchange Fellow, 2022
Miguel Santos, Brazil — Global Partner Schools, 2021
Nadia Tremblay, Canada — Volunteer, 2023
Oliver Brown, UK — Donor Scholar, 2022
Pita Havili, Fiji — Global Partner Schools, 2021
Quincy Adams, USA — Research Fellow, 2023
Rosario García, Mexico — Global Partner Schools, 2022
Sofia Rossi, Italy — Exchange Fellow, 2021
Tariq Hassan, Pakistan heritage/UK — Global Partner Schools, 2022
Ursula Nkemdirim, Nigeria — Global Partner Schools, 2023
Viktor Petrov, Bulgaria — Research Fellow, 2022
Wanjiku Kamau, Kenya — Global Partner Schools, 2021
Xia Wei, Singapore — Exchange Fellow, 2023
Yusuf Abdullahi, Somalia heritage/UK — Global Partner Schools, 2022
Zoe Papadopoulos, Greece — Research Fellow, 2021
Aminata Coulibaly, Ivory Coast — Global Partner Schools, 2023
Bruno Ferreira, Portugal — Exchange Fellow, 2022
Chloe Dupont, France — Volunteer, 2021
Daniyar Seitkali, Kazakhstan — Global Partner Schools, 2022
Esi Antwi, Ghana — Global Partner Schools, 2023
Florencia López, Argentina — Exchange Fellow, 2022
```

Each card includes a 1-sentence quote like:
- *"This program didn't just teach me — it showed me what I was capable of."*
- *"I never thought I could afford university. Abhijeet Foundation made it possible."*
- Vary the quotes authentically. Generate unique, heartfelt, short quotes for each.

**Filter bar:** Dropdown to filter by Program type (All | Project Akash | Nanhi Udaan | Bridge Camps | Tech Lab | Teach Forward | Global)

---

### 8. 💸 Donate Section (`#donate`)

**Primary call to action — emotionally charged.**

```
CHANGE A LIFE TODAY
───────────────────
Choose your impact:

[₹500/mo]     → 1 child's books & stationery for a year
[₹1,000/mo]   → 1 child's school fees for a year
[₹5,000/mo]   → Full scholarship for 1 child
[₹15,000/mo]  → Sponsor a teacher's training
[Custom Amount]

Payment via: Razorpay (Cards, UPI, NetBanking, Wallets)

Tax Benefits:
✅ 80G Certified — 50% tax deduction
✅ FCRA Approved — International donations accepted
✅ CSR Eligible under Companies Act 2013

"Your donation reaches a child within 48 hours."
```

Implement Razorpay payment button embed:
```html
<script src="https://cdn.razorpay.com/static/embed_btn/bundle.js" defer></script>
<form>
  <script
    data-payment_button_id="pl_REPLACE_WITH_ACTUAL_ID"
    data-payment_button_theme="rzp-dark-standard"
    src="https://cdn.razorpay.com/static/embed_btn/bundle.js">
  </script>
</form>
```
> **Note for client:** Replace `pl_REPLACE_WITH_ACTUAL_ID` with your Razorpay Payment Button ID from dashboard.razorpay.com

Also include a **corporate/CSR donation form** (Formspree):
```
Organization Name
Contact Person
Designation
Email | Phone
Donation Amount (₹)
Message
[Submit CSR Inquiry]
```

---

### 9. 📸 Gallery / Visual Impact Section (`#gallery`)

**Masonry photo grid** using CSS grid `grid-auto-rows: 10px` technique.

Use Unsplash photos with education/India themes:
```
https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600  (classroom)
https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600  (children learning)
https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600  (group study)
https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600  (graduation)
https://images.unsplash.com/photo-1544717305-2782549b5136?w=600  (teacher)
https://images.unsplash.com/photo-1574869825163-6e0d19f41af2?w=600  (rural school)
```

Photo lightbox on click (pure CSS/JS, no library).

---

### 10. 📰 Media & Recognition Section (`#recognition`)

```
As Featured In: [Economic Times] [NDTV] [BBC] [The Hindu] [Forbes India]
                [Times of India] [Outlook] [The Wire] [Scroll.in]

Awards & Certifications:
🏆 National Award for Excellence in Social Work — Govt of India, 2022
🌐 UNICEF Global Partner of the Year, 2021
⭐ GuideStar India Platinum Certified
📋 80G | 12A | FCRA | CSR-eligible | Darpan registered
🏅 NGO Box "Top 10 Education NGOs India" — 2023, 2024
```

Logo strip with grayscale logos (or text placeholders) in a horizontal scroll.

---

### 11. 📍 Visit Us Section (`#visit`)

**Office/Center Locations** — Card layout with map embed placeholder.

```
🏠 REGISTERED HEADQUARTERS
   Abhijeet Foundation
   Plot 42, Sector 5, Dwarka
   New Delhi – 110 075
   📞 +91 11-4567-8900
   📧 contact@abhijeetfoundation.org
   🕐 Mon–Sat: 10:00 AM – 6:00 PM

🏫 SOUTH INDIA REGIONAL CENTRE
   #15, 3rd Cross, Koramangala 4th Block
   Bengaluru, Karnataka – 560 034
   📞 +91 80-2345-6789
   🕐 Mon–Fri: 9:30 AM – 5:30 PM

🌾 FIELD OPERATIONS CENTRE
   Village Rampur, Near Polytechnic Road
   Varanasi, Uttar Pradesh – 221 001
   📞 +91 542-234-5678
   🕐 By Appointment

🌐 GLOBAL LIAISON OFFICE
   c/o Indian High Commission Area
   London, UK — EC2A 4NE
   📧 global@abhijeetfoundation.org
```

Google Maps embed (iframe, `src="https://maps.google.com/maps?q=New+Delhi&output=embed"`).

Walk-in visitor info: "You're always welcome. No appointment needed at HQ. Come see the work firsthand."

---

### 12. 📬 Contact & Volunteer Section (`#contact`)

**Two-column layout:**

**Left — Contact Form (Formspree):**
```html
<form action="https://formspree.io/f/REPLACE_WITH_FORM_ID" method="POST">
  Full Name*
  Email Address*
  Phone (optional)
  I want to: [Donate] [Volunteer] [Partner/CSR] [Media Query] [Visit] [Other]
  Message*
  [Send Message]
</form>
```

**Right — Quick Links:**
```
📞 Helpline: 1800-XXX-XXXX (Toll Free)
📧 General: contact@abhijeetfoundation.org
📧 Donations: donate@abhijeetfoundation.org
📧 Partnerships: csr@abhijeetfoundation.org
📧 Media: press@abhijeetfoundation.org
📧 Volunteers: volunteer@abhijeetfoundation.org

Social:
[Twitter/X] [LinkedIn] [Instagram] [Facebook] [YouTube]
```

---

### 13. 📰 Newsletter & Updates (`#newsletter`)

Simple single-field email capture (Formspree):
```
"Get our quarterly impact report — straight to your inbox."
[Email Address] [Subscribe]
```

---

### 14. 🦶 Footer

```
Left:
  [Logo] Abhijeet Foundation
  "Every Child. Every Chance. Every Future."
  Registered NGO | Est. 2009 | New Delhi, India
  CIN: U85300DL2009NPL000000

Center:
  Quick Links | Programs | Reports | Press | Careers | Volunteer

Right:
  80G Reg No: DEL/80G/2024/XXXXX
  FCRA Reg No: XXXXX
  Darpan ID: DL/2009/XXXXX
  GuideStar: Platinum

Bottom bar:
  © 2025 Abhijeet Foundation. All rights reserved.
  Privacy Policy | Terms | Refund Policy | Annual Reports
```

---

## ✨ JavaScript Features

### `main.js` must implement:
1. **Sticky nav** — shrink on scroll (add `.scrolled` class at 80px)
2. **Smooth scroll** — `scrollIntoView({ behavior: 'smooth' })` for all nav links
3. **Counter animation** — Intersection Observer triggers count-up on `#impact` section
4. **Testimonial carousel** — Auto-advance every 5s, pause on hover, manual dots
5. **Student card filter** — Filter by program tag (no library, pure JS)
6. **Mobile hamburger** — Toggle `nav-open` class on body
7. **Scroll reveal** — `IntersectionObserver` adds `.visible` class to `.reveal` elements
8. **Lightbox** — Click gallery image → fullscreen overlay
9. **Donation amount selector** — Active state toggle on preset amounts
10. **Active nav link** — Highlight current section in nav via scroll position tracking

---

## 🌐 Deployment Instructions (GitHub Pages + Custom Domain)

### Step 1: Create GitHub Repository
```bash
# Create a new public repo at github.com named:
abhijeet-foundation

# Push all files
git init
git add .
git commit -m "Initial: Abhijeet Foundation website"
git remote add origin https://github.com/YOUR_USERNAME/abhijeet-foundation.git
git push -u origin main
```

### Step 2: Enable GitHub Pages
1. Go to your repo on GitHub
2. Click **Settings** → **Pages** (left sidebar, under "Code and automation")
3. Under **Source**, select `Deploy from a branch`
4. Choose branch: `main`, folder: `/ (root)`
5. Click **Save**
6. Your site will be live at `https://YOUR_USERNAME.github.io/abhijeet-foundation` within 2–5 minutes

### Step 3: Add CNAME File
Create a file named `CNAME` (no extension) in the repo root:
```
abhijeetfoundation.org
```
Commit and push this file.

### Step 4: Connect Your Domain `abhijeetfoundation.org`
Log in to your domain registrar (GoDaddy / Namecheap / Google Domains etc.) and update DNS:

**Option A — Apex domain (recommended):**
Add 4 **A records** pointing to GitHub's IPs:
```
Type: A  |  Host: @  |  Value: 185.199.108.153
Type: A  |  Host: @  |  Value: 185.199.109.153
Type: A  |  Host: @  |  Value: 185.199.110.153
Type: A  |  Host: @  |  Value: 185.199.111.153
```
Also add:
```
Type: CNAME  |  Host: www  |  Value: YOUR_USERNAME.github.io
```

**Option B — www only:**
```
Type: CNAME  |  Host: www  |  Value: YOUR_USERNAME.github.io
```

### Step 5: Configure Custom Domain in GitHub
1. Go to repo **Settings → Pages**
2. Under **Custom domain**, enter: `abhijeetfoundation.org`
3. Click **Save**
4. Check **Enforce HTTPS** (available after DNS propagates — up to 24 hours)

### Step 6: Verify
- DNS propagation: 1–24 hours (usually under 2 hours)
- Check with: `dig abhijeetfoundation.org` or `https://dnschecker.org`
- Once live: `https://abhijeetfoundation.org` serves your site with free SSL ✅

---

## 🔧 Third-Party Setup (Post-Deployment)

### Formspree (Contact Forms)
1. Go to `formspree.io` → Sign up free
2. Create a new form → Get Form ID (e.g., `xrgjaklp`)
3. Replace `REPLACE_WITH_FORM_ID` in all `<form action>` attributes
4. Free tier: 50 submissions/month (upgrade for more)

### Razorpay Payment Button
1. Go to `razorpay.com` → Create account
2. Dashboard → **Payment Buttons** → Create button
3. Copy the `data-payment_button_id` value
4. Replace `pl_REPLACE_WITH_ACTUAL_ID` in the donate section
5. Razorpay handles all payment processing — no backend needed

### Google Analytics (Optional)
```html
<!-- Add to <head> in index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 📐 Responsive Breakpoints

```css
/* Mobile first */
/* sm: 640px, md: 768px, lg: 1024px, xl: 1280px */

Key behaviors:
- Nav: hamburger below 768px
- Hero: font scale down, single CTA button stack
- Impact grid: 2-col on mobile, 4-col on desktop
- Initiatives: 1-col mobile, 3-col desktop
- Students wall: 1-col mobile, 2-col tablet, 3-col desktop
- Footer: stack to single column on mobile
```

---

## ♿ Accessibility Requirements

- All images: meaningful `alt` text
- Form inputs: proper `<label>` associations
- Color contrast: ≥ 4.5:1 for body text
- Focus indicators visible for keyboard nav
- `aria-label` on icon-only buttons
- `role="navigation"` on `<nav>`
- Skip-to-content link at top of page
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, `<article>`

---

## 🚀 Performance Targets

- Lighthouse score: ≥ 90 (Performance, Accessibility, Best Practices, SEO)
- No external JS libraries (zero jQuery, zero Bootstrap)
- Lazy load images: `loading="lazy"` on all `<img>`
- Minify CSS/JS before final deploy (use `cssnano` or manual)
- `<meta>` tags for SEO and Open Graph:
```html
<meta name="description" content="Abhijeet Foundation — Educating 1 lakh+ children across India. Join us in building a brighter future.">
<meta property="og:title" content="Abhijeet Foundation | Every Child. Every Chance.">
<meta property="og:image" content="https://abhijeetfoundation.org/og-image.jpg">
<meta property="og:url" content="https://abhijeetfoundation.org">
```

---

## 🔮 Future Enhancements (Phase 2)

- Blog/News section (static Markdown files with a simple parser)
- Interactive India map showing active districts (D3.js or SVG)
- Annual Impact Report PDF download
- WhatsApp Chat Button (wa.me link)
- Multilingual toggle: English / हिंदी
- Video testimonials embed (YouTube lite)
- Volunteer portal with application tracking
- Live donation ticker ("₹2,34,000 raised this month")

---

## ✅ Build Checklist for Claude Code

- [ ] `index.html` with all 14 sections
- [ ] `style.css` — complete, mobile-first, no external CSS lib
- [ ] `main.js` — all 10 JS features
- [ ] `CNAME` file with `abhijeetfoundation.org`
- [ ] `.nojekyll` file (empty)
- [ ] `README.md` with deployment steps
- [ ] All 107 student cards generated with unique quotes
- [ ] Razorpay + Formspree placeholders clearly marked
- [ ] Lighthouse ≥ 90 on all metrics
- [ ] Works perfectly on Chrome, Firefox, Safari, mobile
- [ ] Zero external JS dependencies

---

*Brief prepared for: Claude Code | Version 1.0 | May 2025*
*Domain: abhijeetfoundation.org | Hosting: GitHub Pages (Free)*