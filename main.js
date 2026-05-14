(function () {
  'use strict';

  /* ─── DATA ─────────────────────────────────────────────── */

  const TESTIMONIALS = [
    { name: 'Rajiv Menon', role: 'IIT Bombay Graduate, 2023', avatar: 'RM', text: 'I was born in a one-room home in rural Tamil Nadu. Abhijeet Foundation paid for my coaching, my books, and believed in me when no one else did. Today I\'m an engineer. They didn\'t just fund my education — they funded my identity.' },
    { name: 'Sarah Mitchell', role: 'Donor, UK — since 2017', avatar: 'SM', text: 'I donate to many causes globally, but Abhijeet Foundation is different. The transparency reports, the direct calls with field staff, the photos of children I\'ve sponsored — it feels like family. My ₹2,000/month is doing more here than anywhere else.' },
    { name: 'Priya Nair', role: 'Teach Forward Fellow, Kerala', avatar: 'PN', text: 'The fellowship changed who I am. I was a corporate recruit heading to Bangalore. I chose the Fellowship instead. Two years later, I\'ve watched 40 kids learn to read for the first time. No salary could have given me this.' },
    { name: 'Arjun Sharma', role: 'UPSC Topper, AIR 34, 2024', avatar: 'AS', text: 'Abhijeet Foundation\'s UPSC Scholarship program is the reason I could afford to prepare for 3 years without a job. They funded my hostel, my books, my mock test series. I owe my IAS badge to this foundation.' },
    { name: 'Amara Diallo', role: 'UNICEF Partnership Coordinator', avatar: 'AD', text: 'We\'ve partnered with dozens of Indian NGOs. Abhijeet Foundation is exceptional in one regard: execution. Their ground truth matches their reports. In our industry, that\'s rare and it\'s everything.' },
    { name: 'Meera Krishnaswamy', role: 'CSR Head, Infosys Foundation', avatar: 'MK', text: 'When our CSR board reviewed 200 NGOs for our flagship education partnership, Abhijeet Foundation stood out for governance, scale, and heart. Three years of partnership — and we\'ve renewed every single year.' }
  ];

  const STUDENTS = [
    { name: 'Aarav Sharma', location: 'Delhi', program: 'Project Akash', year: '2022', quote: 'The digital lab opened a door I never knew existed.' },
    { name: 'Priya Patel', location: 'Gujarat', program: 'Nanhi Udaan', year: '2021', quote: 'I became the first girl in three generations to finish school.' },
    { name: 'Rohan Mehta', location: 'Maharashtra', program: 'Teach Forward', year: '2023', quote: 'Teaching changed me more than any degree ever could.' },
    { name: 'Ananya Krishnan', location: 'Tamil Nadu', program: 'Bridge Camps', year: '2020', quote: 'Six weeks changed my entire relationship with learning.' },
    { name: 'Vikram Singh', location: 'Rajasthan', program: 'Tech Lab', year: '2023', quote: 'I wrote my first program and felt invincible.' },
    { name: 'Sneha Iyer', location: 'Karnataka', program: 'Nanhi Udaan', year: '2022', quote: 'My parents cried when I got admission to college. So did I.' },
    { name: 'Arjun Verma', location: 'Uttar Pradesh', program: 'UPSC Scholarship', year: '2024', quote: 'AIR 34. Three years of preparation they funded. This badge is theirs too.' },
    { name: 'Kavya Nair', location: 'Kerala', program: 'Knowledge Marathon', year: '2023', quote: 'Winning the national debate showed me my voice matters.' },
    { name: 'Deepak Yadav', location: 'Bihar', program: 'Bridge Camps', year: '2021', quote: 'I had stopped going to school. They found me and brought me back.' },
    { name: 'Pooja Gupta', location: 'Madhya Pradesh', program: 'Nanhi Udaan', year: '2020', quote: 'Every time I study, I think of the stranger who believed in me.' },
    { name: 'Rahul Bose', location: 'West Bengal', program: 'Teach Forward', year: '2022', quote: 'My students call me dada. I am twenty-three. That means everything.' },
    { name: 'Aishwarya Reddy', location: 'Telangana', program: 'Tech Lab', year: '2023', quote: 'I built an app that helps farmers in my village check crop prices.' },
    { name: 'Siddharth Joshi', location: 'Gujarat', program: 'Project Akash', year: '2021', quote: 'The internet showed me the world. Abhijeet Foundation paid the bill.' },
    { name: 'Lakshmi Pillai', location: 'Tamil Nadu', program: 'Nanhi Udaan', year: '2019', quote: 'Seven years of support. Seven years of believing I was worth it.' },
    { name: 'Nikhil Patil', location: 'Maharashtra', program: 'UPSC Scholarship', year: '2023', quote: 'Without the stipend, I would have given up in year two.' },
    { name: 'Divya Choudhary', location: 'Haryana', program: 'Bridge Camps', year: '2022', quote: 'I never thought a girl from my village could dream this big — until they said she could.' },
    { name: 'Amit Kumar', location: 'Jharkhand', program: 'Project Akash', year: '2020', quote: 'The first time I saw a computer screen, I knew my life had changed.' },
    { name: 'Ritu Sharma', location: 'Punjab', program: 'Nanhi Udaan', year: '2021', quote: 'They didn\'t just pay my fees — they attended my graduation.' },
    { name: 'Kartik Mishra', location: 'Uttar Pradesh', program: 'Tech Lab', year: '2022', quote: 'Coding is my superpower. Abhijeet gave me the cape.' },
    { name: 'Sunita Devi', location: 'Bihar', program: 'Parent Literacy', year: '2021', quote: 'I learned to read at forty-two. Now I read my daughter bedtime stories.' },
    { name: 'Manish Tiwari', location: 'Chhattisgarh', program: 'Bridge Camps', year: '2020', quote: 'The camp lasted six weeks. Its impact will last my lifetime.' },
    { name: 'Geeta Rani', location: 'Odisha', program: 'Nanhi Udaan', year: '2022', quote: 'I was supposed to be married at sixteen. Instead I graduated at twenty-two.' },
    { name: 'Suresh Babu', location: 'Andhra Pradesh', program: 'Project Akash', year: '2021', quote: 'My village got broadband and a dream at the same time.' },
    { name: 'Nandita Roy', location: 'West Bengal', program: 'Knowledge Marathon', year: '2023', quote: 'Writing that essay showed me I had something to say to the world.' },
    { name: 'Ravi Shankar', location: 'Tamil Nadu', program: 'Teach Forward', year: '2022', quote: 'Teaching in an underserved school was the hardest and most important thing I\'ve done.' },
    { name: 'Meena Kumari', location: 'Rajasthan', program: 'Nanhi Udaan', year: '2020', quote: 'The scholarship was ₹12,000. The confidence it gave me? Priceless.' },
    { name: 'Vishal Thakur', location: 'Himachal Pradesh', program: 'Project Akash', year: '2023', quote: 'Learning via tablet felt like science fiction. Now it\'s just Tuesday.' },
    { name: 'Poonam Yadav', location: 'Haryana', program: 'Bridge Camps', year: '2021', quote: 'They met me where I was and walked me somewhere better.' },
    { name: 'Sanjay Gohil', location: 'Gujarat', program: 'Tech Lab', year: '2022', quote: 'I taught my father to use email. He cried. I cried.' },
    { name: 'Rekha Pillai', location: 'Kerala', program: 'Nanhi Udaan', year: '2021', quote: 'Nobody in my family had gone past Class 8. I finished Class 12 with distinction.' },
    { name: 'Arun Nair', location: 'Kerala', program: 'UPSC Scholarship', year: '2023', quote: 'The fellowship gave me time. Time gave me my dream.' },
    { name: 'Bhavna Desai', location: 'Maharashtra', program: 'Project Akash', year: '2020', quote: 'We got computers. We got teachers. We got hope.' },
    { name: 'Kiran Malhotra', location: 'Delhi', program: 'Teach Forward', year: '2022', quote: 'I gave up a placement for this fellowship. Not once have I regretted it.' },
    { name: 'Swati Pandey', location: 'Uttar Pradesh', program: 'Nanhi Udaan', year: '2021', quote: 'Education is not just what I received — it\'s who I became.' },
    { name: 'Tarun Khanna', location: 'Punjab', program: 'Tech Lab', year: '2023', quote: 'I won a hackathon at IIT. Six months earlier I\'d never seen a laptop.' },
    { name: 'Usha Devi', location: 'Madhya Pradesh', program: 'Parent Literacy', year: '2022', quote: 'I can now read the school notices that used to confuse me.' },
    { name: 'Varun Kapoor', location: 'Delhi', program: 'Knowledge Marathon', year: '2022', quote: 'Competing nationally gave me confidence I carry into every room.' },
    { name: 'Wajida Shaikh', location: 'Maharashtra', program: 'Nanhi Udaan', year: '2020', quote: 'They gave me a scholarship. I gave myself a future.' },
    { name: 'Yashvardhan Singh', location: 'Rajasthan', program: 'Bridge Camps', year: '2021', quote: 'I dropped out at twelve. Abhijeet Foundation found me and wouldn\'t let go.' },
    { name: 'Zara Siddiqui', location: 'Uttar Pradesh', program: 'Project Akash', year: '2023', quote: 'The e-tutor taught me at 9 PM because I missed class. Who does that?' },
    { name: 'Abhinav Sahu', location: 'Odisha', program: 'Tech Lab', year: '2022', quote: 'Robotics wasn\'t in my vocabulary. Now it\'s in my college application.' },
    { name: 'Brinda Menon', location: 'Tamil Nadu', program: 'Nanhi Udaan', year: '2021', quote: 'The world told me to stop. Abhijeet Foundation said keep going.' },
    { name: 'Chirag Shah', location: 'Gujarat', program: 'UPSC Scholarship', year: '2023', quote: 'Three years of preparation, one organisation behind me, a lifetime of service ahead.' },
    { name: 'Deepika Rawat', location: 'Uttarakhand', program: 'Nanhi Udaan', year: '2020', quote: 'I am the first woman in four generations to vote with full understanding.' },
    { name: 'Eshan Gupta', location: 'Delhi', program: 'Project Akash', year: '2021', quote: 'They gave our school fibre internet. We gave them our futures.' },
    { name: 'Farida Bano', location: 'Uttar Pradesh', program: 'Nanhi Udaan', year: '2022', quote: 'My daughter will never have to ask for permission to dream.' },
    { name: 'Gaurav Nandwani', location: 'Maharashtra', program: 'Tech Lab', year: '2023', quote: 'I built a soil moisture sensor for my father\'s farm. That\'s what AI access does.' },
    { name: 'Heena Saini', location: 'Rajasthan', program: 'Bridge Camps', year: '2021', quote: 'I was invisible until a volunteer came to my village and saw me.' },
    { name: 'Imran Khan', location: 'Maharashtra', program: 'Project Akash', year: '2022', quote: 'Opportunity shouldn\'t depend on postal code. They fixed that for my town.' },
    { name: 'Jhanvi Trivedi', location: 'Gujarat', program: 'Knowledge Marathon', year: '2023', quote: 'National winner at 14. I didn\'t even know that was possible for someone like me.' },
    { name: 'Kalyan Mukherjee', location: 'West Bengal', program: 'Teach Forward', year: '2022', quote: 'I thought I was going to teach. I ended up being taught by my students.' },
    { name: 'Lata Bhosale', location: 'Maharashtra', program: 'Nanhi Udaan', year: '2021', quote: 'School was a luxury my family couldn\'t afford. The Foundation made it free.' },
    { name: 'Mihir Desai', location: 'Gujarat', program: 'Tech Lab', year: '2022', quote: 'I code, therefore I am — at seventeen, in a government school in Surat.' },
    { name: 'Namita Garg', location: 'Delhi', program: 'UPSC Scholarship', year: '2023', quote: 'I trained three years without a salary. They made sure I never went hungry.' },
    { name: 'Omkar Patil', location: 'Maharashtra', program: 'Project Akash', year: '2020', quote: 'My school got a digital lab and overnight became the best in the district.' },
    { name: 'Pallavi Shinde', location: 'Maharashtra', program: 'Nanhi Udaan', year: '2021', quote: 'I\'ve read every book I could since they funded my library card too.' },
    { name: 'Qasim Ali', location: 'Uttar Pradesh', program: 'Bridge Camps', year: '2022', quote: 'Six weeks felt short. The friends and lessons have lasted years.' },
    { name: 'Radha Kumari', location: 'Bihar', program: 'Nanhi Udaan', year: '2020', quote: 'I am proof that where you\'re born doesn\'t decide where you end up.' },
    { name: 'Supriya Hegde', location: 'Karnataka', program: 'Tech Lab', year: '2023', quote: 'I made a website for a local NGO at sixteen. They called it professional.' },
    { name: 'Tejas Kulkarni', location: 'Maharashtra', program: 'Knowledge Marathon', year: '2022', quote: 'The debate stage taught me to think out loud. Now I do it for a living.' },
    { name: 'Uma Devi', location: 'Tamil Nadu', program: 'Nanhi Udaan', year: '2021', quote: 'Seven years of support. Seven years of showing up. This is what love looks like.' },
    { name: 'Vikas Rathore', location: 'Rajasthan', program: 'Teach Forward', year: '2022', quote: 'I teach children who remind me of myself at that age. I refuse to let them feel small.' },
    { name: 'Wasim Sheikh', location: 'West Bengal', program: 'Project Akash', year: '2021', quote: 'The Foundation believed in our school before our school believed in itself.' },
    { name: 'Xeniya Ansari', location: 'Delhi', program: 'Tech Lab', year: '2023', quote: 'I\'m a girl who codes. That used to sound impossible. Now it\'s just Tuesday.' },
    { name: 'Yasmin Shaikh', location: 'Maharashtra', program: 'Nanhi Udaan', year: '2022', quote: 'I wanted to quit in Class 9. My counsellor said no. I\'m glad she did.' },
    { name: 'Zuber Patel', location: 'Gujarat', program: 'Bridge Camps', year: '2021', quote: 'The camp taught me that learning can feel like fun — I\'d forgotten that.' },
    { name: 'Asha Nair', location: 'Kerala', program: 'UPSC Scholarship', year: '2024', quote: 'Service is my calling. This foundation helped me answer it.' },
    { name: 'Babu Lal', location: 'Rajasthan', program: 'Parent Literacy', year: '2021', quote: 'At fifty, I learned to sign my own name instead of a thumbprint.' },
    { name: 'Chandrika Reddy', location: 'Andhra Pradesh', program: 'Nanhi Udaan', year: '2020', quote: 'My mother\'s greatest fear was her daughter\'s future. The Foundation dissolved it.' },
    { name: 'Dhanraj Bhil', location: 'Rajasthan', program: 'Bridge Camps', year: '2022', quote: 'They found me in a farm field and put me back in a classroom.' },
    { name: 'Ekta Jain', location: 'Madhya Pradesh', program: 'Tech Lab', year: '2023', quote: 'I taught my teacher a new software tool. She hugged me. So did I.' },
    { name: 'Fatima Malik', location: 'Uttar Pradesh', program: 'Nanhi Udaan', year: '2021', quote: 'I never asked why they chose me. I only promised to make it worth their faith.' },
    { name: 'Girish Tiwary', location: 'Bihar', program: 'Project Akash', year: '2022', quote: 'Electricity comes and goes in my village. The internet they gave us stays on.' },
    { name: 'Hema Sharma', location: 'Haryana', program: 'Knowledge Marathon', year: '2023', quote: 'I was terrified to speak in public. Now I can\'t stop.' },
    { name: 'Ishaan Kumar', location: 'Uttar Pradesh', program: 'Teach Forward', year: '2022', quote: 'Teaching gave me roots; learning gave me wings.' },
    // International students
    { name: 'Amara Diallo', location: 'Senegal', program: 'Global Partner Schools', year: '2022', intl: true, quote: 'Pen-pals in India showed me that curiosity is a universal language.' },
    { name: 'Ben Okafor', location: 'Nigeria', program: 'Global Partner Schools', year: '2021', intl: true, quote: 'Our partnership reminded me that learning knows no borders.' },
    { name: 'Clara Müller', location: 'Germany', program: 'Exchange Fellow', year: '2023', intl: true, quote: 'India taught me more about education than my entire degree programme did.' },
    { name: 'David Osei', location: 'Ghana', program: 'Global Partner Schools', year: '2022', intl: true, quote: 'The letters from my Indian classmate are still on my wall.' },
    { name: 'Elena Popescu', location: 'Romania', program: 'Teach Forward', year: '2023', intl: true, quote: 'I came to intern. I left transformed.' },
    { name: 'Fatou Camara', location: 'Guinea', program: 'Global Partner Schools', year: '2021', intl: true, quote: 'Eight thousand miles away, someone in India rooted for me to succeed.' },
    { name: 'George Asante', location: 'Ghana', program: 'Global Partner Schools', year: '2022', intl: true, quote: 'Education solidarity — that\'s what Abhijeet Foundation models for the world.' },
    { name: 'Hannah Schmidt', location: 'Austria', program: 'Research Fellow', year: '2023', intl: true, quote: 'No other NGO let me see operations this transparently. It built my faith in the sector.' },
    { name: 'Ibrahim Al-Rashid', location: 'Jordan', program: 'Global Partner Schools', year: '2022', intl: true, quote: 'Children learning together across cultures — this is what peace looks like.' },
    { name: 'Jenna Williams', location: 'USA', program: 'Global Partner Schools', year: '2021', intl: true, quote: 'Two weeks volunteering changed how I think about equity back home.' },
    { name: 'Kofi Mensah', location: 'Ghana', program: 'Global Partner Schools', year: '2023', intl: true, quote: 'My Indian pen-pal and I still talk every month, years later.' },
    { name: 'Lena Andersen', location: 'Denmark', program: 'Exchange Fellow', year: '2022', intl: true, quote: 'I documented their work for my thesis. Then I donated my stipend back.' },
    { name: 'Miguel Santos', location: 'Brazil', program: 'Global Partner Schools', year: '2021', intl: true, quote: 'The Indian model of community learning is something Brazil should replicate.' },
    { name: 'Nadia Tremblay', location: 'Canada', program: 'Global Partner Schools', year: '2023', intl: true, quote: 'I came expecting to give. I left with far more than I brought.' },
    { name: 'Oliver Brown', location: 'UK', program: 'Global Partner Schools', year: '2022', intl: true, quote: 'My family sponsors three children. The updates feel like letters from family.' },
    { name: 'Pita Havili', location: 'Fiji', program: 'Global Partner Schools', year: '2021', intl: true, quote: 'Small island, big connection — India made the world feel smaller and kinder.' },
    { name: 'Quincy Adams', location: 'USA', program: 'Research Fellow', year: '2023', intl: true, quote: 'Their impact data is the most rigorous I\'ve seen in the development sector.' },
    { name: 'Rosario García', location: 'Mexico', program: 'Global Partner Schools', year: '2022', intl: true, quote: 'A Mexican child and an Indian child sharing artwork — that is the future.' },
    { name: 'Sofia Rossi', location: 'Italy', program: 'Exchange Fellow', year: '2021', intl: true, quote: 'The warmth of the teachers here stays with me in every classroom I enter.' },
    { name: 'Tariq Hassan', location: 'UK', program: 'Global Partner Schools', year: '2022', intl: true, quote: 'Heritage connects us. Education elevates us.' },
    { name: 'Ursula Nkemdirim', location: 'Nigeria', program: 'Global Partner Schools', year: '2023', intl: true, quote: 'When I see their model, I dream about what my own country could become.' },
    { name: 'Viktor Petrov', location: 'Bulgaria', program: 'Research Fellow', year: '2022', intl: true, quote: 'Their playbook for scaling rural education is being studied at my university.' },
    { name: 'Wanjiku Kamau', location: 'Kenya', program: 'Global Partner Schools', year: '2021', intl: true, quote: 'Sisterhood across borders. That\'s what the Foundation built for us.' },
    { name: 'Xia Wei', location: 'Singapore', program: 'Exchange Fellow', year: '2023', intl: true, quote: 'Efficiency meets heart — I\'ve never seen it balanced so well.' },
    { name: 'Yusuf Abdullahi', location: 'UK', program: 'Global Partner Schools', year: '2022', intl: true, quote: 'Identity, heritage, education — this Foundation honours all three.' },
    { name: 'Zoe Papadopoulos', location: 'Greece', program: 'Research Fellow', year: '2021', intl: true, quote: 'I came to study them. I ended up becoming an advocate.' },
    { name: 'Aminata Coulibaly', location: 'Ivory Coast', program: 'Global Partner Schools', year: '2023', intl: true, quote: 'Africa and India in dialogue — imagine what we can build together.' },
    { name: 'Bruno Ferreira', location: 'Portugal', program: 'Exchange Fellow', year: '2022', intl: true, quote: 'The dedication of every teacher I met here restored my faith in humanity.' },
    { name: 'Chloe Dupont', location: 'France', program: 'Global Partner Schools', year: '2021', intl: true, quote: 'I spent two months here. I left with a decade\'s worth of perspective.' },
    { name: 'Daniyar Seitkali', location: 'Kazakhstan', program: 'Global Partner Schools', year: '2022', intl: true, quote: 'Central Asia and South Asia share more than maps suggest — our students proved it.' },
    { name: 'Esi Antwi', location: 'Ghana', program: 'Global Partner Schools', year: '2023', intl: true, quote: 'Three girls from three continents became friends because of this Foundation.' },
    { name: 'Florencia López', location: 'Argentina', program: 'Exchange Fellow', year: '2022', intl: true, quote: 'The joy in a child\'s eyes when they finally understand — that\'s the same everywhere.' }
  ];

  /* ─── RENDER TESTIMONIALS ───────────────────────────────── */
  function renderTestimonials() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;
    track.innerHTML = TESTIMONIALS.map(t => `
      <div class="testimonial-card">
        <span class="quote-mark">"</span>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">
          <div class="author-avatar">${t.avatar}</div>
          <div>
            <div class="author-name">${t.name}</div>
            <div class="author-role">${t.role}</div>
          </div>
        </div>
      </div>`).join('');
  }

  /* ─── RENDER STUDENTS ───────────────────────────────────── */
  function getInitials(name) {
    return name.split(' ').slice(0,2).map(n => n[0]).join('');
  }

  function renderStudents() {
    const grid = document.getElementById('studentsGrid');
    if (!grid) return;
    grid.innerHTML = STUDENTS.map(s => `
      <div class="student-card" data-program="${s.program}">
        <div class="student-avatar${s.intl ? ' intl' : ''}">${getInitials(s.name)}</div>
        <div class="student-info">
          <div class="student-name">${s.name}</div>
          <div class="student-meta">${s.location} · ${s.year}</div>
          <div class="student-quote">"${s.quote}"</div>
          <span class="student-badge">${s.program}</span>
        </div>
      </div>`).join('');
  }

  /* ─── 1. STICKY NAV ─────────────────────────────────────── */
  function initStickyNav() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ─── 2. SMOOTH SCROLL ──────────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        if (document.body.classList.contains('nav-open')) {
          document.body.classList.remove('nav-open');
        }
      });
    });
    const scrollBtn = document.getElementById('scrollArrow');
    if (scrollBtn) {
      scrollBtn.addEventListener('click', () => {
        document.querySelector('#impact')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  /* ─── 3. COUNTER ANIMATION ──────────────────────────────── */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const isFloat = target % 1 !== 0;
    const duration = 2000;
    const start = performance.now();
    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = target * ease;
      el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString('en-IN')) + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = prefix + (isFloat ? target : target.toLocaleString('en-IN')) + suffix;
    };
    requestAnimationFrame(update);
  }

  function initCounters() {
    const counters = document.querySelectorAll('.impact-number[data-target]');
    if (!counters.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.done) {
          entry.target.dataset.done = '1';
          animateCounter(entry.target);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(c => observer.observe(c));
  }

  /* ─── 4. TESTIMONIAL CAROUSEL ───────────────────────────── */
  function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const dotsWrap = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    if (!track) return;

    let current = 0;
    let timer = null;
    const total = TESTIMONIALS.length;
    const visibleCount = () => window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;

    function maxIndex() { return Math.max(0, total - visibleCount()); }

    function goTo(idx) {
      current = Math.max(0, Math.min(idx, maxIndex()));
      const cardWidth = track.children[0]?.offsetWidth || 0;
      const gap = 24;
      track.style.transform = `translateX(-${current * (cardWidth + gap)}px)`;
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === current));
      }
    }

    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      const count = maxIndex() + 1;
      for (let i = 0; i < count; i++) {
        const btn = document.createElement('button');
        btn.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        btn.setAttribute('aria-label', `Go to slide ${i + 1}`);
        btn.addEventListener('click', () => { goTo(i); resetTimer(); });
        dotsWrap.appendChild(btn);
      }
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(() => goTo(current >= maxIndex() ? 0 : current + 1), 5000);
    }

    buildDots();
    resetTimer();

    prevBtn?.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
    nextBtn?.addEventListener('click', () => { goTo(current + 1); resetTimer(); });

    track.closest('.testimonials-section')?.addEventListener('mouseenter', () => clearInterval(timer));
    track.closest('.testimonials-section')?.addEventListener('mouseleave', resetTimer);

    window.addEventListener('resize', () => { buildDots(); goTo(current); }, { passive: true });
  }

  /* ─── 5. STUDENT FILTER ─────────────────────────────────── */
  function initStudentFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const grid = document.getElementById('studentsGrid');
    if (!grid || !filterBtns.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        grid.querySelectorAll('.student-card').forEach(card => {
          card.classList.toggle('hidden', filter !== 'All' && card.dataset.program !== filter);
        });
      });
    });
  }

  /* ─── 6. MOBILE HAMBURGER ───────────────────────────────── */
  function initHamburger() {
    const burger = document.getElementById('hamburger');
    const overlay = document.getElementById('navOverlay');
    if (!burger) return;
    burger.addEventListener('click', () => document.body.classList.toggle('nav-open'));
    overlay?.addEventListener('click', () => document.body.classList.remove('nav-open'));
  }

  /* ─── 7. SCROLL REVEAL ──────────────────────────────────── */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
  }

  /* ─── 8. LIGHTBOX ───────────────────────────────────────── */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeBtn = document.getElementById('lightboxClose');
    if (!lightbox || !lightboxImg) return;

    document.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const src = item.querySelector('img')?.src;
        const alt = item.querySelector('img')?.alt || '';
        if (!src) return;
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    const close = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };
    closeBtn?.addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ─── 9. DONATION AMOUNT SELECTOR ──────────────────────── */
  function initDonationSelector() {
    const amountBtns = document.querySelectorAll('.amount-btn');
    const customInput = document.getElementById('customAmount');
    if (!amountBtns.length) return;
    amountBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        amountBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (customInput) customInput.value = '';
      });
    });
    customInput?.addEventListener('input', () => {
      amountBtns.forEach(b => b.classList.remove('active'));
    });
  }

  /* ─── 10. ACTIVE NAV LINK ───────────────────────────────── */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
  }

  /* ─── INIT ──────────────────────────────────────────────── */
  function init() {
    renderTestimonials();
    renderStudents();
    initStickyNav();
    initSmoothScroll();
    initCounters();
    initCarousel();
    initStudentFilter();
    initHamburger();
    initScrollReveal();
    initLightbox();
    initDonationSelector();
    initActiveNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
