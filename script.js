/* ==========================================================================
   Amartya & Devopriya · Bou-bhaat Reception — script.js
   Vanilla JavaScript, no libraries.
   1 Config · 2 Translations · 3 Helpers · 4 Illustrations (SVG) ·
   5 Language · 6 Landing screen · 7 Effects (petals, confetti, fireworks) ·
   8 Scroll (reveal, parallax, nav) · 9 Countdown · 10 Calendar · 11 Map ·
   12 RSVP · 13 Gallery & lightbox · 14 Guest book · 15 Music · 16 Start
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- 1. Configuration: edit details here ---------- */
  const CONFIG = {
    event: {
      start: '2027-01-31T18:30:00+05:30',
      end: '2027-01-31T23:00:00+05:30', // used for calendar invites and the "live" window
      title: 'Bou-bhaat Reception · Amartya & Devopriya',
      location: 'Pathuriaghata Rajbari (Khelat Bhavan), 47 Pathuria Ghat Street, Pathuriaghata, North Kolkata, West Bengal 700006',
      description: 'The Lahiri family warmly invites you to the Bou-bhaat reception of Amartya & Devopriya.\n' +
        'Reception: 6:30 PM onwards · Dinner: 7:30 PM onwards\n' +
        'Nearest metro: Girish Park (Blue Line) · Landmark: Natun Bazar · Parking & valet available\n' +
        'RSVP: Mrs. Keya Lahiri, +91 94323 00411\n' +
        'Map: https://maps.app.goo.gl/BNbXX3WYZTtDLT5C8'
    },
    rsvp: { whatsapp: '919432300411' },
    map: {
      link: 'https://maps.app.goo.gl/BNbXX3WYZTtDLT5C8',
      query: 'Pathuriaghata Rajbari, 47 Pathuriaghata Street, Pathuriaghata, Kolkata 700006'
    },
    // Couple portraits: upload groom.jpg and bride.jpg next to index.html.
    // .jpg, .jpeg, .png and .webp are all detected. Until a photo exists, the gold illustration is shown.
    photos: { groom: 'groom.jpeg', bride: 'bride.jpeg' },  // exact file names load fastest (no guessing)
    // Music: upload your song as music.mp3 (or music.m4a) next to index.html.
    // If no file is found, a built-in raga instrumental plays instead.
    music: {
      files: ['music.mp3', 'music.m4a', 'music.MP3'],
      title: { en: 'Our chosen song', bn: 'আমাদের পছন্দের গান' },          // shown when your file plays
      builtInTitle: { en: 'Raga Bhupali · esraj-style instrumental', bn: 'রাগ ভূপালি · এসরাজ-ধাঁচের যন্ত্রসংগীত' },
      volume: 0.7
    },
    // Sound effects from your own files (next to index.html). If a file is missing,
    // the built-in sound is used. conch = the shankhas on the home screen.
    sounds: {
      conch: { files: ['conch.mp3', 'conch.m4a', 'conch.MP3'], volume: 0.9 }
    },
    gallery: {
      // Couple photos: upload photo1.jpg, photo2.jpg, photo3.jpg … (numbered without gaps).
      // When at least one is found, the gallery becomes "Our Moments" and shows only your photos.
      photos: {
        // Exact files to show, in order. Listing them lets the gallery show your photos straight away
        // (no searching for files, and the illustrations never appear). Leave empty to search for photo1, photo2 …
        files: ['photo1.jpeg', 'photo2.jpeg', 'photo3.jpeg', 'photo4.jpeg'],
        prefix: 'photo',
        max: 4,   // only used when files is empty
        // Optional captions, by photo number. Leave empty for no caption.
        // Example:  3: { en: 'Our first trip to Darjeeling', bn: 'আমাদের প্রথম দার্জিলিং ভ্রমণ' },
        captions: {}
      },
      // Illustrations shown until your photos are uploaded
      illustrations: [
      { art: 'palace', layout: 'wide', title: { en: 'The Rajbari', bn: 'রাজবাড়ি' }, text: { en: 'A heritage rajbari, where we celebrate', bn: 'ঐতিহ্যবাহী রাজবাড়ি — উৎসবের ঠিকানা' } },
      { art: 'shankha', title: { en: 'Shankha', bn: 'শঙ্খ' }, text: { en: 'The conch that heralds every auspicious beginning', bn: 'প্রতিটি শুভ সূচনার শঙ্খধ্বনি' } },
      { art: 'lotus', layout: 'tall', title: { en: 'Padma', bn: 'পদ্ম' }, text: { en: 'Purity, grace and new beginnings', bn: 'শুদ্ধতা, সৌন্দর্য ও নতুন শুরু' } },
      { art: 'alpana', title: { en: 'Alpana', bn: 'আলপনা' }, text: { en: 'Rice-paste patterns that welcome the bride home', bn: 'নববধূকে বরণ করার আলপনা' } },
      { art: 'diya', layout: 'tall', title: { en: 'Prodip', bn: 'প্রদীপ' }, text: { en: 'A lamp lit for blessings', bn: 'আশীর্বাদের প্রদীপ' } },
      { art: 'butterfly', title: { en: 'Prajapati', bn: 'প্রজাপতি' }, text: { en: 'Symbol of Prajapati, lord of marriage', bn: 'বিবাহের দেবতা প্রজাপতির প্রতীক' } },
      { art: 'toporMukut', layout: 'wide', title: { en: 'Topor & Mukut', bn: 'টোপর ও মুকুট' }, text: { en: 'The groom’s topor and the bride’s crown', bn: 'বরের টোপর, কনের মুকুট' } },
      { art: 'paan', title: { en: 'Shubhodrishti', bn: 'শুভদৃষ্টি' }, text: { en: 'Betel leaves lowered for the first auspicious glance', bn: 'পানপাতা সরিয়ে প্রথম শুভদৃষ্টি' } }
      ]
    }
  };

  /* ---------- 2. Translations ----------
     English text lives in index.html (good for search engines) and is read at start-up.
     Bengali text for the page, and both languages for messages built in script, live here. */
  const BN = {
    'intro.eyebrow': 'লাহিড়ী পরিবারের সাদর আমন্ত্রণ',
    'intro.event': 'বৌভাত ও প্রীতিভোজ',
    'name.groom': 'অমর্ত্য',
    'amp': 'ও',
    'name.bride': 'দেবপ্রিয়া',
    'intro.hint': 'অথবা শুধু স্পর্শ করুন · সুরসহ উপভোগ করুন',
    'intro.pull': 'খুলতে দড়িটি নিচে টানুন',
    'intro.pullAria': 'আমন্ত্রণপত্র খুলতে দড়িটি টানুন',
    'hero.shankhaAria': 'শাঁখ বাজান',
    'hero.shankhaHint': 'শাঁখ বাজিয়ে আশীর্বাদ জানান',
    'env.to': 'আপনার ও আপনার পরিবারের জন্য আমন্ত্রণ',
    'env.sealAria': 'সিলমোহর ভেঙে আমন্ত্রণপত্র খুলুন',
    'env.hint': 'সিলমোহরে স্পর্শ করে খুলুন',
    'env.from': 'ভালোবাসায়, লাহিড়ী পরিবার',
    'veil.aria': 'শুভদৃষ্টির জন্য পানপাতা সরান',
    'veil.hint': 'শুভদৃষ্টির জন্য ছবিটি স্পর্শ করুন',
    'diya.aria': 'তাঁর স্মরণে প্রদীপ জ্বালান',
    'diya.hint': 'তাঁর স্মরণে প্রদীপটি জ্বালাতে স্পর্শ করুন',
    'diya.lit': 'তাঁর স্মৃতিতে প্রদীপ জ্বলছে',
    'gallery.titlePhotos': 'আমাদের মুহূর্ত',
    'gallery.subPhotos': 'পুরো পর্দায় দেখতে যে-কোনো ছবিতে চাপুন',
    'topbar.tag': 'শুভ বৌভাত',
    'hero.kicker': 'শুভ বৌভাত',
    'hero.scroll': 'শুরু করতে নিচে দেখুন',
    'inv.title': 'সানন্দ আমন্ত্রণ',
    'inv.mantra': '“তোমার এই হৃদয় আমার হোক, আমার এই হৃদয় তোমার হোক।” — বিবাহের মন্ত্র',
    'inv.hosts': 'শ্রী অশোক কুমার লাহিড়ী ও শ্রীমতী কেয়া লাহিড়ী',
    'inv.request': 'সবিনয় নিবেদন করছেন যে, তাঁদের পুত্র',
    'inv.groom': 'শ্রীমান অমর্ত্য',
    'inv.with': '-র সহিত',
    'inv.bride': 'কল্যাণীয়া দেবপ্রিয়া',
    'inv.daughter': 'স্বর্গীয় শ্রী সৌমেন রায় ও শ্রীমতী শ্রাবণী রায়-এর কন্যা',
    'inv.closing': '-র শুভ বিবাহ উপলক্ষে আয়োজিত বৌভাত ও প্রীতিভোজের অনুষ্ঠানে আপনার সবান্ধব উপস্থিতি ও আশীর্বাদ একান্ত কাম্য।',
    'inv.signoff': 'বিনীত,<br><strong>লাহিড়ী পরিবার</strong>',
    'couple.kicker': 'শুভ পরিণয়',
    'couple.title': 'নবদম্পতি',
    'couple.sub': 'দুটি হৃদয়, একটি পথচলা',
    'couple.groomRole': 'পাত্র',
    'couple.groomName': 'অমর্ত্য লাহিড়ী',
    'couple.groomParents': 'শ্রী অশোক কুমার লাহিড়ী ও শ্রীমতী কেয়া লাহিড়ী-র পুত্র',
    'couple.brideRole': 'নববধূ',
    'couple.brideName': 'দেবপ্রিয়া রায়',
    'couple.brideParents': 'স্বর্গীয় শ্রী সৌমেন রায় ও শ্রীমতী শ্রাবণী রায়-এর কন্যা',
    'story.kicker': 'ভালোবাসার গল্প',
    'story.title': 'আমাদের গল্প',
    'story.sub': 'সময়ের পাতায় ধীরে ধীরে লেখা',
    'story.d1': '২০১৫',
    'story.t1': 'প্রথম দেখা',
    'story.p1': 'সেন্ট্রাল মডার্ন স্কুলের সহপাঠী। প্রতিদিন একই ক্লাসে উপস্থিতি, অথচ একে অপরের জীবনে তখনও কেবলই একটি নাম মাত্র।',
    'story.d2': '২০১৮',
    'story.t2': 'আবার দেখা',
    'story.p2': 'স্কুল শেষ, পথও আলাদা। দুজনেই ব্যস্ত হয়ে পড়েছিল নিজেদের জীবনে। অথচ কোথাও যেন সময় তাদের জন্য এক অদেখা মুহূর্ত জমিয়ে রেখেছিল—যেখানে ভালোবাসা নিঃশব্দে এসে হাত ধরেছিল দুজনের।',
    'story.d3': '১৯ মার্চ ২০১৮',
    'story.t3': 'মনের কথা',
    'story.p3': 'অনেকদিনের না-বলা অনুভূতিগুলো একদিন সাহসের রূপ নিল। হোয়াটসঅ্যাপে মনের কথা জানাল সে, আর সঙ্গে পাঠাল নিজের কণ্ঠে গাওয়া রবীন্দ্রসংগীত—<em>“আমার পরান যাহা চায়”</em>। যেন গানটাই হয়ে উঠল ভালোবাসার প্রথম চিঠি',
    'story.d4': 'বৃহস্পতিবার, ২৮ জানুয়ারি ২০২৭',
    'story.t4': 'শুভ বিবাহ',
    'story.p4': 'সাত পাকে বাঁধা পড়া, সারাজীবনের অঙ্গীকার — ক্যালকাটা কুইন ব্যাঙ্কোয়েট, আগরপাড়া।',
    'story.d5': 'পরবর্তী অধ্যায়',
    'story.t5': 'বৌভাত',
    'story.p5': 'লাহিড়ী পরিবারে দেবপ্রিয়াকে বরণ করে নেওয়ার সন্ধ্যা — আপনার উপস্থিতিই হবে আমাদের সেরা উপহার।',
    'details.kicker': 'শুভ অনুষ্ঠান',
    'details.title': 'উৎসবের সন্ধ্যা',
    'details.dateLabel': 'তারিখ',
    'details.date': 'রবিবার, ৩১ জানুয়ারি ২০২৭',
    'details.timeLabel': 'অভ্যর্থনা',
    'details.time': 'সন্ধ্যা ৬:৩০ থেকে',
    'details.dinnerLabel': 'প্রীতিভোজ',
    'details.dinner': 'সন্ধ্যা ৭:৩০ থেকে',
    'details.venueLabel': 'স্থান',
    'details.venue': 'পাথুরিয়াঘাটা রাজবাড়ি<br><span class="card__sub">(খেলাৎ ভবন)</span>',
    'details.addressLabel': 'ঠিকানা',
    'details.address': '৪৭ পাথুরিয়াঘাটা স্ট্রিট, পাথুরিয়াঘাটা,<br>উত্তর কলকাতা, পশ্চিমবঙ্গ ৭০০০০৬',
    'details.parkingLabel': 'পার্কিং',
    'details.parking': 'পার্কিং ও ভ্যালে পরিষেবা আছে',
    'details.metroLabel': 'নিকটতম মেট্রো',
    'details.metro': 'গিরিশ পার্ক<br>(ব্লু লাইন)',
    'details.rsvpLabel': 'উপস্থিতি ও যোগাযোগ',
    'details.rsvpName': 'শ্রীমতী কেয়া লাহিড়ী',
    'count.title': 'শুভক্ষণের অপেক্ষা',
    'count.days': 'দিন',
    'count.hours': 'ঘণ্টা',
    'count.minutes': 'মিনিট',
    'count.seconds': 'সেকেন্ড',
    'venue.kicker': 'উৎসবের ঠিকানা',
    'venue.title': 'অনুষ্ঠানস্থল',
    'venue.sub': 'পুরনো উত্তর কলকাতার প্রাণকেন্দ্রে এক ঐতিহ্যবাহী রাজবাড়ি',
    'venue.open': 'গুগল ম্যাপে খুলুন',
    'venue.directions': 'পথনির্দেশ',
    'venue.metro': 'নিকটতম মেট্রো: <strong>গিরিশ পার্ক</strong> (ব্লু লাইন)',
    'venue.landmark': 'ল্যান্ডমার্ক: <strong>নতুন বাজার</strong>-এর কাছে',
    'venue.parking': 'পার্কিং ও <strong>ভ্যালে পরিষেবা</strong> উপলব্ধ',
    'save.kicker': 'শুভ দিন',
    'save.title': 'তারিখটি মনে রাখবেন',
    'save.date': '৩১ জানুয়ারি ২০২৭',
    'save.sub': 'আপনার ক্যালেন্ডারে যোগ করুন — এক দিন আগে মনে করিয়ে দেবে।',
    'save.google': 'গুগল ক্যালেন্ডার',
    'save.apple': 'অ্যাপল ক্যালেন্ডার',
    'save.outlook': 'আউটলুক',
    'save.download': '.ics ফাইল ডাউনলোড',
    'rsvp.kicker': 'উপস্থিতি',
    'rsvp.title': 'আপনার উপস্থিতি জানান',
    'rsvp.sub': 'হোয়াটসঅ্যাপেই জানান — যেখানে আমাদের গল্পের শুরু।',
    'rsvp.name': 'আপনার নাম',
    'rsvp.namePh': 'পুরো নাম',
    'rsvp.phone': 'ফোন নম্বর',
    'rsvp.phonePh': '১০ সংখ্যার মোবাইল নম্বর',
    'rsvp.attend': 'আপনি কি আসছেন?',
    'rsvp.yes': 'অবশ্যই আসছি',
    'rsvp.no': 'আসতে পারছি না',
    'rsvp.message': 'নবদম্পতির জন্য বার্তা (ঐচ্ছিক)',
    'rsvp.messagePh': 'আপনার আশীর্বাদ ও শুভেচ্ছা…',
    'rsvp.submit': 'হোয়াটসঅ্যাপে পাঠান',
    'rsvp.note': 'আপনার উত্তর হোয়াটসঅ্যাপে খুলবে — শ্রীমতী কেয়া লাহিড়ীকে পাঠানোর জন্য প্রস্তুত।',
    'rsvp.doneTitle': 'ধন্যবাদ!',
    'rsvp.doneText': 'হোয়াটসঅ্যাপ খুলছে — শুধু ‘পাঠান’ চাপুন।',
    'rsvp.fallback': 'আবার হোয়াটসঅ্যাপ খুলুন',
    'rsvp.again': 'আরেকটি উত্তর পাঠান',
    'gallery.kicker': 'সোনালি মুহূর্ত',
    'gallery.title': 'সোনার রঙে বাঙালি বিয়ে',
    'gallery.sub': 'পুরো পর্দায় দেখতে যে-কোনো ছবিতে চাপুন',
    'family.kicker': 'আশীর্বাদ',
    'family.title': 'পরিবারের আশীর্বাদে',
    'family.groomSide': 'পাত্রের পিতা-মাতা',
    'family.hosts': 'আয়োজক',
    'family.gFather': 'শ্রী অশোক কুমার লাহিড়ী',
    'family.gMother': 'শ্রীমতী কেয়া লাহিড়ী',
    'family.brideSide': 'নববধুর পিতা-মাতা',
    'family.bFather': 'স্বর্গীয় শ্রী সৌমেন রায়',
    'family.memory': 'চিরকাল আমাদের হৃদয়ে — তাঁর আশীর্বাদই আমাদের পথের আলো',
    'family.bMother': 'শ্রীমতী শ্রাবণী রায়',
    'family.blessing': 'ভালোবাসার বন্ধনে আজ দুটি পরিবার এক। অমর্ত্য ও দেবপ্রিয়ার নতুন জীবনের শুরুতে আপনাদের আশীর্বাদ প্রার্থনা করি।',
    'wishes.kicker': 'শুভেচ্ছা',
    'wishes.title': 'শুভেচ্ছা ও আশীর্বাদ',
    'wishes.sub': 'নবদম্পতির জন্য কিছু লিখুন — হোয়াটসঅ্যাপে পরিবারের কাছে পৌঁছে যাবে।',
    'wishes.name': 'আপনার নাম',
    'wishes.wish': 'আপনার শুভেচ্ছা',
    'wishes.wishPh': 'অমর্ত্য ও দেবপ্রিয়ার জন্য আশীর্বাদ লিখুন…',
    'wishes.submit': 'শুভেচ্ছা পাঠান',
    'wishes.note': 'আপনার শুভেচ্ছা এই ফোনে রাখা থাকবে এবং হোয়াটসঅ্যাপে পরিবারের কাছে যাবে।',
    'wishes.empty': 'প্রথম শুভেচ্ছাটি আপনার হোক।',
    'footer.made': 'ভালোবাসা',
    'footer.for': 'দিয়ে তৈরি',
    'footer.names': 'অমর্ত্য ও দেবপ্রিয়ার জন্য',
    'footer.event': 'বৌভাত · ৩১ জানুয়ারি ২০২৭',
    'footer.hashNote': '“Amar” — অমর্ত্যর নাম, আবার বাংলায় “আমার”।',
    'footer.contact': 'যোগাযোগ: শ্রীমতী কেয়া লাহিড়ী',
    'nav.home': 'শুরু',
    'nav.story': 'গল্প',
    'nav.event': 'অনুষ্ঠান',
    'nav.rsvp': 'উপস্থিতি',
    'nav.wishes': 'শুভেচ্ছা',
    'music.now': 'এখন বাজছে',
    'music.volume': 'ভলিউম',
    'music.mute': 'শব্দ বন্ধ করুন',
    'music.settings': 'ভলিউম',
    'music.play': 'গান চালান',
    'lb.full': 'পূর্ণ পর্দা',
    'lb.close': 'বন্ধ করুন',
    'lb.prev': 'আগের ছবি',
    'lb.next': 'পরের ছবি'
  };

  // English text for content that only appears after photos are found
  const EN_EXTRA = {
    'gallery.titlePhotos': 'Our Moments',
    'gallery.subPhotos': 'Tap any photo to view it full screen'
  };

  // Strings used only by the script, in both languages
  const MSG = {
    en: {
      errName: 'Please enter your name.',
      errPhone: 'Please enter a valid phone number.',
      errAttend: 'Please let us know if you can attend.',
      errWish: 'Please write your name and a wish.',
      countLive: 'The celebration has begun — welcome!',
      countPast: 'Thank you for celebrating with us.',
      calSaved: 'Calendar file saved — open it to add the event.',
      calIOS: 'Opening Calendar… if nothing happens, open this page in Safari.',
      musicPlay: 'Play music',
      musicPause: 'Pause music',
      musicMute: 'Mute',
      musicUnmute: 'Unmute',
      wishSaved: 'Your wish is saved — opening WhatsApp…',
      galleryOpen: 'Open',
      rsvpHead: '*RSVP — Bou-bhaat Reception of Amartya & Devopriya*',
      rsvpWhen: 'Sunday, 31 January 2027 · Pathuriaghata Rajbari',
      rsvpName: 'Name', rsvpPhone: 'Phone', couple: 'Amartya & Devopriya', photoWord: 'Photo',
      rsvpAttend: 'Attending', rsvpYes: 'Yes, joyfully', rsvpNo: 'Regretfully, no',
      rsvpMsg: 'Message',
      wishHead: '*A wish for Amartya & Devopriya*',
      doneYes: 'WhatsApp is opening with your RSVP — just tap send. We can’t wait to see you!',
      doneNo: 'WhatsApp is opening with your RSVP — just tap send. You will be missed.'
    },
    bn: {
      errName: 'অনুগ্রহ করে আপনার নাম লিখুন।',
      errPhone: 'সঠিক ফোন নম্বর লিখুন।',
      errAttend: 'আপনি আসছেন কি না জানান।',
      errWish: 'নাম ও শুভেচ্ছা দুটোই লিখুন।',
      countLive: 'উৎসব শুরু হয়ে গেছে — স্বাগতম!',
      countPast: 'আমাদের আনন্দে সামিল হওয়ার জন্য ধন্যবাদ।',
      calSaved: 'ক্যালেন্ডার ফাইল সেভ হয়েছে — খুলে অনুষ্ঠানটি যোগ করুন।',
      calIOS: 'ক্যালেন্ডার খুলছে… কিছু না হলে পাতাটি Safari-তে খুলুন।',
      musicPlay: 'গান চালান',
      musicPause: 'গান থামান',
      musicMute: 'শব্দ বন্ধ করুন',
      musicUnmute: 'শব্দ চালু করুন',
      wishSaved: 'আপনার শুভেচ্ছা রাখা হলো — হোয়াটসঅ্যাপ খুলছে…',
      galleryOpen: 'খুলুন',
      rsvpHead: '*উপস্থিতি — অমর্ত্য ও দেবপ্রিয়ার বৌভাত*',
      rsvpWhen: 'রবিবার, ৩১ জানুয়ারি ২০২৭ · পাথুরিয়াঘাটা রাজবাড়ি',
      rsvpName: 'নাম', rsvpPhone: 'ফোন', couple: 'অমর্ত্য ও দেবপ্রিয়া', photoWord: 'ছবি',
      rsvpAttend: 'আসছেন', rsvpYes: 'হ্যাঁ, অবশ্যই', rsvpNo: 'দুঃখিত, আসতে পারছি না',
      rsvpMsg: 'বার্তা',
      wishHead: '*অমর্ত্য ও দেবপ্রিয়ার জন্য শুভেচ্ছা*',
      doneYes: 'হোয়াটসঅ্যাপ খুলছে — শুধু ‘পাঠান’ চাপুন। আপনার অপেক্ষায় রইলাম!',
      doneNo: 'হোয়াটসঅ্যাপ খুলছে — শুধু ‘পাঠান’ চাপুন। আপনাকে মিস করব।'
    }
  };

  /* ---------- 3. Helpers ---------- */
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  let lang = 'en';
  const EN = {};
  const t = key => (lang === 'bn' && BN[key] !== undefined ? BN[key] : EN[key] !== undefined ? EN[key] : key);
  const m = key => MSG[lang][key];
  const num = (n, pad = 2) => {
    const s = String(n).padStart(pad, '0');
    return lang === 'bn' ? s.replace(/\d/g, d => BN_DIGITS[d]) : s;
  };

  let toastTimer;
  function toast(text, ms = 3200) {
    const el = $('#toast');
    el.textContent = text;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), ms);
  }

  function waLink(text) {
    return 'https://wa.me/' + CONFIG.rsvp.whatsapp + '?text=' + encodeURIComponent(text);
  }

  /* ---------- 4. Illustrations: original SVG art drawn in code ----------
     Gold strokes use the shared gradients defined at the top of index.html. */
  const svgWrap = (vb, inner, cls = '', extra = '') =>
    `<svg class="art ${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" ${extra}>${inner}</svg>`;
  const P = (d, cls = 'a-gold', attrs = '') => `<path class="${cls}" d="${d}" ${attrs}/>`;
  const C = (cx, cy, r, cls = 'a-gold') => `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const f1 = v => Math.round(v * 10) / 10;

  // Dots along a quadratic curve (chandan patterns, borders)
  function dotsQuad(p0, p1, p2, n, r, cls) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const tt = n === 1 ? .5 : i / (n - 1);
      const x = (1 - tt) * (1 - tt) * p0[0] + 2 * (1 - tt) * tt * p1[0] + tt * tt * p2[0];
      const y = (1 - tt) * (1 - tt) * p0[1] + 2 * (1 - tt) * tt * p1[1] + tt * tt * p2[1];
      s += C(f1(x), f1(y), r, cls);
    }
    return s;
  }

  // Rings of petals/dots around a centre — used for mandala and alpana
  function ring(cx, cy, r, n, shape, cls, offset = 0) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i + offset;
      s += `<g transform="rotate(${f1(a)} ${cx} ${cy})">${shape(cx, cy - r, cls)}</g>`;
    }
    return s;
  }
  const leaf = (len, w) => (x, y, cls) => P(`M${x} ${y}Q${f1(x + w)} ${f1(y - len / 2)} ${x} ${f1(y - len)}Q${f1(x - w)} ${f1(y - len / 2)} ${x} ${y}Z`, cls);
  const paisley = (len, w) => (x, y, cls) => P(`M${x} ${y}C${f1(x + w)} ${f1(y - len * .3)} ${f1(x + w * .7)} ${f1(y - len)} ${x} ${f1(y - len)}C${f1(x - w * .5)} ${f1(y - len)} ${f1(x - w * .6)} ${f1(y - len * .6)} ${f1(x - w * .1)} ${f1(y - len * .55)}C${f1(x + w * .35)} ${f1(y - len * .5)} ${f1(x + w * .2)} ${f1(y - len * .75)} ${x} ${f1(y - len * .72)}`, cls);
  const dot = r => (x, y, cls) => C(x, y, r, cls);

  const shankhaInner = () =>
    `<path d="M14 58Q22 46 30 50Q36 40 46 44Q54 32 64 37C90 18 140 16 172 28C192 36 198 56 190 70C182 84 160 92 130 96C100 99 70 92 52 82C36 74 24 66 14 58Z" fill="url(#gIvory)" stroke="url(#gGold)" stroke-width="1.8"/>` +
    `<path d="M188 66C168 62 146 72 128 96C152 94 172 88 184 78Z" fill="url(#gPetalLight)" opacity=".55"/>` +
    P('M188 66C168 62 146 72 128 96') +
    P('M30 50Q34 58 30 66M46 44Q52 56 46 70M64 37Q72 56 62 78') +
    `<path d="M80 30C92 48 92 70 78 88" fill="none" stroke="url(#gGold)" stroke-width="5" stroke-linecap="round"/>` +
    P('M100 25C108 46 108 70 98 92M128 21C138 42 140 66 132 90', 'a-gold', 'stroke-opacity=".5"') +
    C(14, 58, 3.2, 'a-dot') + C(84, 46, 1.6, 'a-dot-red') + C(85, 60, 1.6, 'a-dot-red') + C(83, 74, 1.6, 'a-dot-red');

  const lotusMiniInner = (cx, cy, s = 1) => {
    const k = v => f1(v * s);
    return `<g transform="translate(${cx} ${cy})">` +
      P(`M0 ${k(-22)}C${k(8)} ${k(-12)} ${k(8)} ${k(2)} 0 ${k(10)}C${k(-8)} ${k(2)} ${k(-8)} ${k(-12)} 0 ${k(-22)}Z`) +
      P(`M0 ${k(10)}C${k(-14)} ${k(8)} ${k(-24)} ${k(-2)} ${k(-26)} ${k(-14)}C${k(-14)} ${k(-14)} ${k(-4)} ${k(-4)} 0 ${k(10)}Z`) +
      P(`M0 ${k(10)}C${k(14)} ${k(8)} ${k(24)} ${k(-2)} ${k(26)} ${k(-14)}C${k(14)} ${k(-14)} ${k(4)} ${k(-4)} 0 ${k(10)}Z`) +
      P(`M${k(-30)} ${k(14)}Q0 ${k(22)} ${k(30)} ${k(14)}`) + '</g>';
  };

  const toporInner = () =>
    `<path d="M20 138L50 14L80 138Z" fill="url(#gIvory)" stroke="url(#gGold)" stroke-width="1.6"/>` +
    P('M20 138q7.5 11 15 0q7.5 11 15 0q7.5 11 15 0q7.5 11 15 0') +
    P('M27 112H73M33 88H67M39 64H61M44 42H56') +
    P('M50 94l6 7-6 7-6-7zM50 70l4 6-4 6-4-6zM50 48l3 4-3 4-3-4z') +
    P('M35 126c-6-6-5-11 1-13c3 5 3 10-1 13zM65 126c6-6 5-11-1-13c-3 5-3 10 1 13z') +
    C(50, 11, 4, 'a-dot') + P('M50 7V1') +
    dotsQuad([24, 146], [50, 152], [76, 146], 7, 1.6, 'a-dot');

  const mukutInner = () =>
    `<path d="M10 86C10 60 22 52 28 36C34 56 44 60 60 16C76 60 86 56 92 36C98 52 110 60 110 86Q60 96 10 86Z" fill="url(#gIvory)" stroke="url(#gGold)" stroke-width="1.6"/>` +
    P('M20 82C22 66 28 60 30 50M100 82C98 66 92 60 90 50M60 32C54 52 50 64 48 80M60 32C66 52 70 64 72 80') +
    C(60, 62, 7) + C(60, 62, 2.6, 'a-dot') +
    C(28, 33, 3, 'a-dot') + C(60, 13, 3.4, 'a-dot') + C(92, 33, 3, 'a-dot') +
    P('M12 86Q60 98 108 86') + dotsQuad([16, 91], [60, 101], [104, 91], 9, 1.4, 'a-dot');

  const wing = `<path d="M60 48C46 20 16 10 8 26C2 40 22 56 58 54Z" fill="url(#gMaroon)" stroke="url(#gGold)" stroke-width="1.4"/>` +
    `<path d="M58 56C40 58 22 68 26 84C30 96 50 84 59 62Z" fill="url(#gMaroon)" stroke="url(#gGold)" stroke-width="1.4"/>` +
    C(26, 30, 7.5) + C(26, 30, 3.6, 'a-dot') + C(42, 40, 2, 'a-dot') + C(38, 76, 3, 'a-dot') +
    P('M52 50C42 38 30 32 18 30M55 58C47 66 39 72 33 80', 'a-gold', 'stroke-opacity=".6"');

  const betelLeaf = (stroke = 1.6) =>
    `<path d="M100 170C92 178 58 166 42 132C28 100 44 62 100 14C156 62 172 100 158 132C142 166 108 178 100 170Z" fill="url(#gLeaf)" stroke="url(#gGold)" stroke-width="${stroke}"/>` +
    P('M100 170V26M100 142C80 130 64 114 56 94M100 142C120 130 136 114 144 94M100 104C86 94 76 82 72 66M100 104C114 94 124 82 128 66', 'a-gold', 'stroke-opacity=".7"');

  const ART = {
    tassel: () => {
      let fringe = '';
      for (let i = -9; i <= 9; i++) {
        fringe += `<path d="M${f1(28 + i * .7)} 30Q${f1(28 + i * 1.1)} 58 ${f1(28 + i * 1.45)} 88" fill="none" stroke="${i % 2 ? '#8b1a2b' : 'url(#gGold)'}" stroke-width="1.7" stroke-linecap="round"/>`;
      }
      return svgWrap('0 0 56 96',
        `<circle cx="28" cy="6" r="5.5" fill="url(#gGold)"/>` +
        `<path d="M19 12h18l-3 11H22z" fill="url(#gGoldV)"/>` +
        `<g class="tassel__fringe">${fringe}<path d="M16 44Q28 49 40 44" fill="none" stroke="url(#gGold)" stroke-width="3.2" stroke-linecap="round"/></g>` +
        `<ellipse cx="28" cy="27" rx="10" ry="4.5" fill="#8b1a2b" stroke="url(#gGold)" stroke-width="1.3"/>`, 'tassel');
    },

    leaf: () => svgWrap('0 0 200 190', betelLeaf(2), 'leaf'),

    divider: () => svgWrap('0 0 240 26',
      P('M4 13H90M150 13H236') + P('M90 13l5-4 5 4-5 4zM140 13l5-4 5 4-5 4z') +
      P('M120 2c5 5 5 12 0 20c-5-8-5-15 0-20z') +
      P('M120 22c-9-1-15-6-16-13c8 0 14 5 16 13zM120 22c9-1 15-6 16-13c-8 0-14 5-16 13z') +
      C(4, 13, 1.8, 'a-dot') + C(236, 13, 1.8, 'a-dot') + C(70, 13, 1.4, 'a-dot') + C(170, 13, 1.4, 'a-dot')),

    palace: (opts = {}) => {
      const k = opts.light ? 'a-maroon' : 'a-gold';
      const p = d => P(d, k);
      let s = `<rect class="a-soft" x="70" y="92" width="260" height="108"/>`;
      s += p('M4 200H396') + p('M172 200v-4h56v4M178 196v-4h44v4');
      s += p('M70 200V92H330V200') + p('M62 92H338M66 86H334');
      let bal = 'M70 70H146M254 70H330';
      for (let x = 76; x <= 142; x += 7) bal += `M${x} 71v15`;
      for (let x = 258; x <= 326; x += 7) bal += `M${x} 71v15`;
      s += p(bal);
      [70, 108, 292, 330].forEach(x => { s += p(`M${x - 4} 70c-1-5 2-8 4-9c2 1 5 4 4 9zM${x} 61v-4`); });
      s += p('M146 86L200 44L254 86') + p('M162 86L200 57L238 86') + C(200, 74, 6, k) + p('M200 44V24M200 24l16 5-16 5');
      const cols = [];
      for (let i = 0; i < 8; i++) cols.push(f1(84 + i * (232 / 7)));
      let c = '';
      cols.forEach(x => { c += `M${f1(x - 3)} 100V142M${f1(x + 3)} 100V142M${f1(x - 6)} 98h12M${f1(x - 5)} 144h10`; });
      s += p(c);
      let arches = '', lamps = '', windows = '', ground = '';
      for (let i = 0; i < 7; i++) {
        const x1 = cols[i] + 6, x2 = cols[i + 1] - 6, cx = f1((cols[i] + cols[i + 1]) / 2);
        arches += `M${f1(x1)} 108Q${cx} 97 ${f1(x2)} 108`;
        lamps += `<path class="${k}" d="M${cx} 106v11"/><ellipse class="p-lamp" cx="${cx}" cy="121" rx="2.8" ry="4.2"/>`;
        const r = f1((cols[i + 1] - cols[i]) / 2 - 5);
        ground += `M${f1(cx - r)} 200V178A${r} ${r} 0 0 1 ${f1(cx + r)} 178V200`;
        windows += `<path class="p-window" d="M${f1(cx - r + 3)} 200V179A${f1(r - 3)} ${f1(r - 3)} 0 0 1 ${f1(cx + r - 3)} 179V200Z"/>`;
      }
      s += windows + p(arches) + lamps + p(ground);
      let rail = 'M70 148H330M70 154H330';
      for (let x = 74; x <= 326; x += 6) rail += `M${x} 148v6`;
      s += p(rail);
      [[14, 70, 1], [386, 330, -1]].forEach(([outer, inner, dir]) => {
        const lo = Math.min(outer, inner), hi = Math.max(outer, inner);
        s += p(`M${outer} 200V118H${inner}`) + p(`M${lo - 4} 118H${hi}M${lo - 2} 113H${hi}`);
        let wb = `M${lo} 100H${hi}`;
        for (let x = lo + 4; x <= hi - 2; x += 7) wb += `M${x} 101v12`;
        s += p(wb) + p(`M${outer + dir * 2} 100c-1-5 2-8 4-9`);
        [lo + 9, lo + 33].forEach(wx => {
          s += `<path class="p-window" d="M${wx} 156v-14a7 7 0 0 1 14 0v14z"/>` + p(`M${wx} 156v-14a7 7 0 0 1 14 0v14zM${wx - 2} 158h18`);
          s += p(`M${wx} 200v-18a7 7 0 0 1 14 0v18`);
        });
      });
      return svgWrap('0 0 400 210', s, 'palace');
    },

    mandala: () => {
      const c = 200;
      let s = '<g class="a-gold">';
      s += C(c, c, 16, '') + C(c, c, 24, '');
      s += ring(c, c, 24, 8, leaf(30, 10), '');
      s += C(c, c, 70, '') + ring(c, c, 70, 16, leaf(40, 13), '');
      s += C(c, c, 112, '') + ring(c, c, 112, 32, leaf(16, 7), '');
      s += C(c, c, 140, '') + ring(c, c, 140, 24, leaf(48, 18), '', 7.5);
      s += C(c, c, 196, '');
      s += '</g><g class="a-dot">' + ring(c, c, 60, 16, dot(1.8), '') + ring(c, c, 132, 32, dot(2), '') + ring(c, c, 190, 48, dot(1.5), '') + '</g>';
      return svgWrap('0 0 400 400', s, 'mandala');
    },

    mandalaSmall: () => {
      const c = 100;
      let s = '<g class="a-gold">' + C(c, c, 12, '') + ring(c, c, 12, 8, leaf(22, 8), '') + C(c, c, 46, '') +
        ring(c, c, 46, 16, leaf(30, 10), '') + C(c, c, 92, '') + '</g>';
      s += '<g class="a-dot">' + ring(c, c, 40, 16, dot(1.4), '') + ring(c, c, 86, 24, dot(1.6), '') + '</g>';
      return svgWrap('0 0 200 200', s, 'mandala');
    },

    alpana: () => {
      const c = 200, k = 'a-ivory';
      let s = C(c, c, 10, k) + ring(c, c, 10, 8, leaf(34, 12), k) + C(c, c, 52, k);
      s += ring(c, c, 52, 12, paisley(46, 16), k);
      s += C(c, c, 104, k) + ring(c, c, 104, 24, leaf(20, 8), k, 7.5);
      s += C(c, c, 130, k) + ring(c, c, 130, 16, paisley(56, 20), k, 11.25);
      s += C(c, c, 192, k);
      s += ring(c, c, 46, 12, dot(2.2), 'a-dot-ivory no-draw', 15) + ring(c, c, 118, 32, dot(2), 'a-dot-ivory no-draw') + ring(c, c, 186, 48, dot(1.8), 'a-dot-ivory no-draw');
      return svgWrap('0 0 400 400', s, 'alpana');
    },

    lotus: () => {
      const petal = (r, h, w, grad, pd) =>
        `<g class="petal" style="--r:${r}deg;--pd:${pd}s"><path d="M100 140C${100 - w} ${140 - h * .35} ${f1(100 - w * .7)} ${140 - h * .82} 100 ${140 - h}C${f1(100 + w * .7)} ${140 - h * .82} ${100 + w} ${140 - h * .35} 100 140Z" fill="url(#${grad})" stroke="url(#gGold)" stroke-width="1"/>` +
        `<path d="M100 134V${140 - h + 14}" class="a-gold" stroke-opacity=".45" stroke-width="1"/></g>`;
      let s = `<ellipse class="lotus__glow" cx="100" cy="92" rx="86" ry="64" fill="url(#gGlow)"/>`;
      s += `<path d="M22 148C58 136 142 136 178 148C142 160 58 160 22 148Z" fill="url(#gLeaf)" opacity=".9"/>` + P('M30 158C70 168 130 168 170 158', 'a-gold', 'stroke-opacity=".6"');
      s += petal(-80, 66, 20, 'gPetalLight', .05) + petal(80, 66, 20, 'gPetalLight', .05);
      s += petal(-56, 84, 23, 'gPetalLight', .2) + petal(56, 84, 23, 'gPetalLight', .2);
      s += petal(-30, 100, 24, 'gPetal', .35) + petal(30, 100, 24, 'gPetal', .35);
      s += petal(0, 112, 24, 'gPetal', .5);
      s += `<ellipse cx="100" cy="140" rx="16" ry="5" fill="url(#gGold)"/>`;
      return svgWrap('0 0 200 172', s, 'lotus');
    },

    lotusMini: () => svgWrap('0 0 80 60', lotusMiniInner(40, 32, 1)),

    shankha: () => svgWrap('0 0 200 120', shankhaInner(), 'shankha'),

    // Real conch photo for the home screen (the two tappable shankhas): shankha.webp next to index.html
    shankhaReal: () => svgWrap('0 0 448 252',
      '<image href="shankha.webp" width="448" height="252"/>', 'shankha shankha--real'),

    shankhaPair: () => svgWrap('0 0 300 100',
      `<g transform="translate(0 6) scale(.62)">${shankhaInner()}</g>` +
      `<g transform="translate(300 6) scale(-.62 .62)">${shankhaInner()}</g>` +
      lotusMiniInner(150, 54, .95)),

    butterfly: () => svgWrap('0 0 120 100',
      `<g class="bf-wing">${wing}</g><g transform="translate(120 0) scale(-1 1)"><g class="bf-wing">${wing}</g></g>` +
      `<ellipse cx="60" cy="56" rx="3.2" ry="16" fill="url(#gGoldV)"/><circle cx="60" cy="38" r="3.6" fill="url(#gGold)"/>` +
      P('M59 36C56 26 50 20 44 18M61 36C64 26 70 20 76 18') + C(44, 18, 1.8, 'a-dot') + C(76, 18, 1.8, 'a-dot'), 'butterfly'),

    diya: () => svgWrap('0 0 100 110',
      `<g class="flame-wrap"><circle class="flame-glow" cx="56" cy="38" r="32" fill="url(#gGlow)"/>` +
      `<g class="flame"><path d="M56 54C47 46 48 32 56 12C64 32 65 46 56 54Z" fill="url(#gFlame)"/><path d="M56 51c-3-4-3-10 0-16c3 6 3 12 0 16z" fill="#fffbe6"/></g></g>` +
      `<path d="M10 60C16 80 36 89 56 89C76 89 92 79 96 62C82 57 70 56 54 56C38 56 24 57 10 60Z" fill="url(#gGold)"/>` +
      `<path d="M12 61C30 65 80 65 95 62" fill="none" stroke="#7a5418" stroke-width="1.2"/>` +
      `<ellipse cx="54" cy="59" rx="30" ry="2.6" fill="#6b2f08" opacity=".5"/>` +
      `<g fill="#8a6420">${[24, 36, 48, 60, 72, 84].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 74 : 72}" r="1.6"/>`).join('')}</g>` +
      `<path d="M42 88h28l-4 10H46z" fill="url(#gGoldV)"/><path d="M34 101h44" stroke="url(#gGold)" stroke-width="4" stroke-linecap="round"/>`, 'diya'),

    topor: () => svgWrap('0 0 100 156', toporInner(), 'topor'),
    mukut: () => svgWrap('0 0 120 104', mukutInner(), 'mukut'),

    toporMukut: () => svgWrap('0 0 260 170',
      `<g transform="translate(28 8)">${toporInner()}</g>` +
      `<g transform="translate(122 58) scale(1.05)">${mukutInner()}</g>` +
      dotsQuad([16, 162], [130, 172], [244, 162], 15, 1.5, 'a-dot'), 'topor-mukut'),

    paan: () => {
      const leafP = betelLeaf();
      return svgWrap('0 0 200 200',
        C(100, 30, 4.5, 'a-dot-red') + dotsQuad([78, 34], [100, 12], [122, 34], 9, 1.6, 'a-dot-ivory') +
        `<g transform="translate(-30 14) rotate(-18 100 170)">${leafP}</g>` +
        `<g transform="translate(30 14) rotate(18 100 170)">${leafP}</g>`, 'paan');
    },

    groom: () => {
      let s = `<circle cx="100" cy="128" r="74" fill="url(#gGlow)" opacity=".35"/>`;
      s += `<g class="no-draw">${ring(100, 128, 66, 36, dot(1.3), 'a-dot')}</g>`;
      s += `<path class="a-soft-ivory" d="M70 108L100 12L130 108Q100 118 70 108Z"/>`;
      s += P('M70 108L100 12L130 108') + P('M70 108Q100 118 130 108') + P('M70 108q7.5 10 15 1q7.5 10 15 1q7.5 10 15 -1q7.5 10 15 -1');
      s += P('M76 88Q100 94 124 88M83 64Q100 68 117 64M90 40Q100 42 110 40');
      s += P('M100 70l4 6-4 6-4-6zM100 46l3 5-3 5-3-5zM86 98c-4-6-2-11 3-13c2 5 1 10-3 13zM114 98c4-6 2-11-3-13c-2 5-1 10 3 13z');
      s += C(100, 10, 3, 'a-dot no-draw') + P('M100 7V1');
      s += P('M100 112C80 112 73 128 74 146C75 166 87 180 100 180C113 180 125 166 126 146C127 128 120 112 100 112Z');
      s += P('M74 142c-6 0-7 10-1 14M126 142c6 0 7 10 1 14');
      s += P('M84 138q7-4 12 0M104 138q5-4 12 0M85 147q6 4 11 0M104 147q6 4 11 0M100 148q-3 10 1 13q2 1 4 0M93 168q7 4 14 0');
      s += `<g class="no-draw">${C(94, 126, 1.2, 'a-dot-ivory') + C(100, 124, 1.4, 'a-dot-ivory') + C(106, 126, 1.2, 'a-dot-ivory')}</g>`;
      s += P('M90 178C90 188 88 196 82 200M110 178C110 188 112 196 118 200');
      s += P('M84 199Q100 208 116 199M86 203Q100 212 114 203');
      s += P('M82 200C58 204 40 218 34 260M118 200C142 204 160 218 166 260');
      s += P('M100 210V260');
      s += `<g class="no-draw">${C(100, 220, 1.8, 'a-dot') + C(100, 232, 1.8, 'a-dot') + C(100, 244, 1.8, 'a-dot')}</g>`;
      s += P('M152 214C132 228 118 242 110 260M158 224C140 238 128 250 122 260');
      s += `<path class="a-dots no-draw" d="M155 219C136 233 123 246 116 260"/>`;
      return svgWrap('0 0 200 260', s, 'portrait-art');
    },

    bride: () => {
      let s = `<circle cx="100" cy="124" r="74" fill="url(#gGlow)" opacity=".35"/>`;
      s += `<g class="no-draw">${ring(100, 124, 66, 36, dot(1.3), 'a-dot')}</g>`;
      s += P('M100 86C70 86 58 108 58 134C58 168 50 196 28 260M100 86C130 86 142 108 142 134C142 168 150 196 172 260');
      s += P('M66 118C64 160 58 198 42 260M134 118C136 160 142 198 158 260');
      s += `<path class="a-dots no-draw" d="M62 126C60 164 54 200 35 260M138 126C140 164 146 200 165 260"/>`;
      s += `<path class="a-soft-ivory" d="M70 104C70 90 78 84 82 72C86 84 92 86 100 58C108 86 114 84 118 72C122 84 130 90 130 104Q100 96 70 104Z"/>`;
      s += P('M70 104C70 90 78 84 82 72C86 84 92 86 100 58C108 86 114 84 118 72C122 84 130 90 130 104Q100 96 70 104Z');
      s += P('M78 100C80 92 84 88 86 84M122 100C120 92 116 88 114 84M100 66C97 80 95 88 94 98M100 66C103 80 105 88 106 98');
      s += `<g class="no-draw">${C(82, 70, 2.4, 'a-dot') + C(100, 56, 2.8, 'a-dot') + C(118, 70, 2.4, 'a-dot')}</g>`;
      s += P('M100 104C82 104 76 120 77 138C78 158 89 170 100 170C111 170 122 158 123 138C124 120 118 104 100 104Z');
      s += `<path d="M100 100V109" stroke="#c0392b" stroke-width="2.2" stroke-linecap="round" class="no-draw"/>`;
      s += `<g class="no-draw">${C(100, 117, 3.2, 'a-dot-red')}` +
        dotsQuad([80, 131], [83, 117], [95, 114], 6, 1.15, 'a-dot-ivory') +
        dotsQuad([120, 131], [117, 117], [105, 114], 6, 1.15, 'a-dot-ivory') +
        dotsQuad([90, 112], [100, 104], [110, 112], 5, 1, 'a-dot-ivory') + '</g>';
      s += P('M85 131q6-4 11 0M104 131q6-4 11 0M86 139q5 4 10 0M104 139q5 4 10 0M100 140q-3 9 1 12q2 1 4 0');
      s += `<path class="no-draw" d="M94 158q6 4 12 0q-6 3-12 0z" fill="#b3243a"/>`;
      s += `<circle class="a-gold" cx="108" cy="148" r="4" stroke-width="1"/>` + P('M112 147q7-4 10-11', 'a-gold', 'stroke-width="1"');
      s += `<g class="no-draw"><path d="M73 152a4 4 0 0 1 8 0z" fill="url(#gGold)"/><path d="M119 152a4 4 0 0 1 8 0z" fill="url(#gGold)"/></g>`;
      s += P('M77 142v8M123 142v8');
      s += P('M92 168C92 178 90 186 84 190M108 168C108 178 110 186 116 190');
      s += P('M84 192Q100 206 116 192M80 198Q100 218 120 198');
      s += `<g class="no-draw">${dotsQuad([84, 196], [100, 210], [116, 196], 7, 1.5, 'a-dot')}${C(100, 214, 3, 'a-dot')}</g>`;
      s += P('M84 190C68 196 60 214 56 260M116 190C140 200 148 220 150 260M116 196C112 214 108 236 106 260');
      return svgWrap('0 0 200 260', s, 'portrait-art');
    }
  };

  function renderArt() {
    $$('[data-art]').forEach(el => {
      const name = el.dataset.art;
      if (!ART[name]) return;
      const light = !!el.closest('.section--light');
      el.innerHTML = ART[name]({ light });
    });
    // Mark drawable illustrations
    ['.intro__palace svg', '.venue__palace svg', '.details__alpana svg', '.portrait__art svg'].forEach(sel => {
      $$(sel).forEach(svg => prepDraw(svg));
    });
  }

  // Line drawing: measure each stroke and hide it until play
  function prepDraw(svg) {
    svg.classList.add('draw-svg');
    const items = $$('.a-gold, .a-ivory, .a-maroon', svg).filter(el => !el.closest('.no-draw') && !el.classList.contains('no-draw') && typeof el.getTotalLength === 'function');
    const step = items.length > 60 ? 1.4 / items.length : 0.035;
    items.forEach((el, i) => {
      let len = 0;
      try { len = el.getTotalLength(); } catch (e) { len = 0; }
      if (!len) return;
      el.style.strokeDasharray = len + ' ' + len;
      el.style.strokeDashoffset = len;
      el.style.setProperty('--dd', (i * step).toFixed(3) + 's');
      el.classList.add('draw-path');
    });
  }
  function playDraw(svg) {
    if (!svg || svg.classList.contains('is-drawn')) return;
    svg.classList.add('is-drawn');
    const paths = $$('.draw-path', svg);
    requestAnimationFrame(() => paths.forEach(el => { el.style.strokeDashoffset = '0'; }));
    setTimeout(() => paths.forEach(el => { el.style.strokeDasharray = ''; el.style.strokeDashoffset = ''; }), reduceMotion ? 50 : 5200);
  }

  /* ---------- 4b. Photos uploaded by the couple ----------
     Tries name.jpg, name.jpeg, name.png … and resolves with the first that exists (or null). */
  const EXTS = ['jpg', 'jpeg', 'png', 'webp', 'JPG'];
  function probe(base) {
    return new Promise(resolve => {
      if (/\.[a-z0-9]{3,4}$/i.test(base)) { // exact file name given: try just that one
        const img = new Image();
        img.onload = () => resolve(base);
        img.onerror = () => resolve(null);
        img.src = base;
        return;
      }
      let i = 0;
      const next = () => {
        if (i >= EXTS.length) { resolve(null); return; }
        const url = base + '.' + EXTS[i++];
        const img = new Image();
        img.onload = () => resolve(url);
        img.onerror = next;
        img.src = url;
      };
      next();
    });
  }

  function loadPortraits() {
    [['groom', '#groomPortrait', 'Amartya Lahiri'], ['bride', '#bridePortrait', 'Devopriya Roy']].forEach(([key, sel, alt]) => {
      const base = CONFIG.photos[key];
      if (!base) return;
      probe(base).then(url => {
        if (!url) return;
        const el = $(sel);
        el.innerHTML = `<img src="${url}" alt="${alt}" decoding="async">`;
        el.classList.add('has-photo');
        el.removeAttribute('role');
        el.removeAttribute('aria-label');
      });
    });
  }

  /* ---------- 5. Language ---------- */
  function captureEnglish() {
    $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (EN[k] === undefined) EN[k] = el.innerHTML.trim(); });
    $$('[data-i18n-ph]').forEach(el => { const k = el.dataset.i18nPh; if (EN[k] === undefined) EN[k] = el.getAttribute('placeholder'); });
    $$('[data-i18n-aria]').forEach(el => { const k = el.dataset.i18nAria; if (EN[k] === undefined) EN[k] = el.getAttribute('aria-label'); });
    Object.keys(EN_EXTRA).forEach(k => { if (EN[k] === undefined) EN[k] = EN_EXTRA[k]; });
  }

  function applyLanguage() {
    root.lang = lang === 'bn' ? 'bn' : 'en';
    $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(el => el.setAttribute('placeholder', t(el.dataset.i18nPh)));
    $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    $$('.lang-switch__btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    // Refresh script-built content
    Gallery.relabel();
    Countdown.render(true);
    Wishes.render();
    Music.relabel();
    RSVP.relabel();
  }

  function setLang(next, animate = true) {
    if (next === lang && animate) return;
    lang = next;
    store.set('ad-lang', lang);
    if (!animate || reduceMotion) { applyLanguage(); return; }
    body.classList.add('is-switching');
    setTimeout(() => {
      applyLanguage();
      requestAnimationFrame(() => body.classList.remove('is-switching'));
    }, 260);
  }

  function initLanguage() {
    captureEnglish();
    const saved = store.get('ad-lang', null);
    lang = saved || ((navigator.language || '').toLowerCase().startsWith('bn') ? 'bn' : 'en');
    $$('.lang-switch__btn').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  }

  /* ---------- 6. Landing screen ---------- */
  let opened = false;

  function glowSprite(size, rgb) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, `rgba(${rgb},1)`);
    grad.addColorStop(.25, `rgba(${rgb},.6)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return c;
  }

  const IntroParticles = (() => {
    let ctx, canvas, w, h, raf, parts = [], sprite;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function loop(time) {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y += p.vy;
        p.x += Math.sin(time * .0006 + p.ph) * .25;
        if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
        ctx.globalAlpha = .25 + .75 * Math.abs(Math.sin(time * p.tw + p.ph));
        const s = p.r * 7;
        ctx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    }
    return {
      start() {
        canvas = $('#introCanvas');
        if (!canvas || reduceMotion) return;
        ctx = canvas.getContext('2d');
        sprite = glowSprite(48, '255,214,140');
        resize();
        window.addEventListener('resize', resize);
        const n = Math.round(clamp(w * h / 9000, 30, 90));
        for (let i = 0; i < n; i++) parts.push({ x: Math.random() * w, y: Math.random() * h, r: rand(.6, 2.3), vy: -rand(.15, .6), ph: Math.random() * 6.28, tw: rand(.0008, .0025) });
        raf = requestAnimationFrame(loop);
      },
      stop() { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); parts = []; }
    };
  })();

  function introFlowers() {
    const wrap = $('#introFlowers');
    if (!wrap || reduceMotion) return;
    const kinds = ['marigold', 'marigold', 'jasmine', 'rose', 'jasmine'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('span');
      s.className = 'fl fl--' + pick(kinds);
      s.style.setProperty('--x', rand(2, 94).toFixed(1) + '%');
      s.style.setProperty('--s', rand(16, 30).toFixed(0) + 'px');
      s.style.setProperty('--dur', rand(9, 16).toFixed(1) + 's');
      s.style.setProperty('--delay', (-rand(0, 14)).toFixed(1) + 's');
      s.style.setProperty('--sway', rand(-50, 50).toFixed(0) + 'px');
      frag.appendChild(s);
    }
    wrap.appendChild(frag);
  }

  function openInvitation() {
    if (opened) return;
    opened = true;
    const intro = $('#intro');
    Music.start(); // must run inside the guest's gesture so phones allow sound
    Music.sfx('bell');
    intro.classList.add('is-opening');
    body.classList.add('is-open');
    setTimeout(() => FX.confetti(), reduceMotion ? 0 : 450);
    setTimeout(() => { Reveal.start(); }, reduceMotion ? 0 : 900);
    setTimeout(() => {
      intro.hidden = true;
      IntroParticles.stop();
      body.classList.remove('is-locked');
      Ambient.start();
      Countdown.afterOpen();
      const main = $('#main');
      try { main.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      if (location.hash && location.hash.length > 1) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    }, reduceMotion ? 100 : 2000);
  }

  // The guest opens the palace doors. Made forgiving on phones:
  //  - any tap or pull on the rope, the tassel, the "Pull the tassel" text or the gold centre line opens it
  //  - any swipe up or down (30px or more) anywhere on the opening screen also opens it
  function initIntro() {
    const intro = $('#intro');
    const pull = $('#pull');
    const tassel = $('#openInvite');
    const MAX = 120, SWIPE = 30, CENTRE = 44; // CENTRE: half-width of the tappable strip along the centre line
    const ROPE = '#pull, .intro__pull, .intro__hint';
    let startX = null, startY = 0, onRope = false, amount = 0;
    IntroParticles.start();
    introFlowers();
    setTimeout(() => playDraw($('.intro__palace svg')), 300);

    const setPull = v => { amount = v; pull.style.setProperty('--pull', v.toFixed(1) + 'px'); };
    // Open right away, inside the guest's gesture, so phones allow the music to start
    const openNow = () => {
      if (opened) return;
      if (amount < 40) { pull.classList.add('is-dragging'); setPull(80); void pull.offsetWidth; } // show a little tug
      pull.classList.remove('is-dragging', 'is-ready');
      pull.classList.add('is-pulled');
      openInvitation();
      setTimeout(() => setPull(0), 260); // spring back up as the doors swing open
    };
    const reset = () => { startX = null; pull.classList.remove('is-dragging', 'is-ready'); setPull(0); };

    function begin(x, y, target) {
      if (opened || target.closest('.lang-switch')) { startX = null; return; }
      startX = x; startY = y;
      onRope = !!target.closest(ROPE) || Math.abs(x - window.innerWidth / 2) <= CENTRE;
      if (onRope) pull.classList.add('is-dragging');
    }
    function move(x, y) {
      if (startX === null || !onRope) return;
      const dy = Math.max(0, y - startY);
      setPull(MAX * (1 - Math.exp(-dy / MAX))); // the rope stretches as it is pulled
      pull.classList.toggle('is-ready', amount >= 30);
    }
    function end(x, y) {
      if (startX === null) return false;
      const moved = Math.max(Math.abs(x - startX), Math.abs(y - startY));
      const ok = onRope || moved >= SWIPE; // rope: any tap or pull; elsewhere: a swipe
      startX = null;
      if (ok) { openNow(); return true; }
      reset();
      return false;
    }

    // Touch screens
    intro.addEventListener('touchstart', e => {
      if (e.touches.length > 1) { startX = null; return; }
      const t = e.touches[0];
      begin(t.clientX, t.clientY, e.target);
    }, { passive: true });
    intro.addEventListener('touchmove', e => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY); }, { passive: true });
    intro.addEventListener('touchend', e => {
      const t = e.changedTouches[0];
      if (t && end(t.clientX, t.clientY) && e.cancelable) e.preventDefault(); // no extra click afterwards
    }, { passive: false });
    intro.addEventListener('touchcancel', e => {
      const t = e.changedTouches[0];
      if (onRope && t) end(t.clientX, t.clientY); else reset();
    });

    // Mouse and pen
    intro.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') begin(e.clientX, e.clientY, e.target); });
    window.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') move(e.clientX, e.clientY); });
    window.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') end(e.clientX, e.clientY); });

    // Keyboard (Enter / Space on the tassel) and any other click on it
    tassel.addEventListener('click', openNow);
  }

  /* ---------- 7. Effects: falling petals, confetti, fireworks ---------- */
  function makeSprite(size, draw) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    draw(c.getContext('2d'), size);
    return c;
  }
  const PETAL_SPRITES = () => [
    makeSprite(48, (g, s) => { // rose petal
      const grad = g.createLinearGradient(0, 0, s, s); grad.addColorStop(0, '#e2667a'); grad.addColorStop(1, '#8b1a2b');
      g.fillStyle = grad; g.beginPath(); g.moveTo(s / 2, 4);
      g.bezierCurveTo(s - 4, s * .3, s - 6, s - 8, s / 2, s - 4); g.bezierCurveTo(6, s - 8, 4, s * .3, s / 2, 4); g.fill();
    }),
    makeSprite(48, (g, s) => { // marigold petal
      const grad = g.createLinearGradient(0, 0, 0, s); grad.addColorStop(0, '#ffd56a'); grad.addColorStop(1, '#e8830f');
      g.fillStyle = grad; g.beginPath(); g.ellipse(s / 2, s / 2, s * .22, s * .4, 0, 0, Math.PI * 2); g.fill();
    }),
    makeSprite(48, (g, s) => { // jasmine flower
      g.fillStyle = '#fffaf0';
      for (let i = 0; i < 5; i++) { g.save(); g.translate(s / 2, s / 2); g.rotate(i * Math.PI * 2 / 5); g.beginPath(); g.ellipse(0, -s * .2, s * .1, s * .2, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
      g.fillStyle = '#e8cf8a'; g.beginPath(); g.arc(s / 2, s / 2, s * .07, 0, Math.PI * 2); g.fill();
    }),
    makeSprite(32, (g, s) => { // gold leaf flake
      const grad = g.createLinearGradient(0, 0, s, s); grad.addColorStop(0, '#f7e7b0'); grad.addColorStop(1, '#a77c2c');
      g.fillStyle = grad; g.beginPath(); g.moveTo(s / 2, 2); g.lineTo(s - 4, s / 2); g.lineTo(s / 2, s - 2); g.lineTo(4, s / 2); g.fill();
    })
  ];

  const Ambient = (() => {
    let canvas, ctx, w, h, raf, last = 0, parts = [], sprites, running = false;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn(p, top) {
      p.kind = Math.random() < .12 ? 3 : Math.floor(Math.random() * 3);
      p.size = rand(12, 22) * (p.kind === 3 ? .6 : 1);
      p.x = Math.random() * w;
      p.y = top ? -30 : Math.random() * h;
      p.vy = rand(26, 60);
      p.vx = rand(-12, 12);
      p.rot = Math.random() * 6.28;
      p.vr = rand(-1.2, 1.2);
      p.flip = Math.random() * 6.28;
      p.vf = rand(1.5, 3.5);
      p.sway = rand(10, 30);
      p.ph = Math.random() * 6.28;
      p.alpha = rand(.55, .9);
      return p;
    }
    function loop(now) {
      const dt = Math.min(.05, (now - last) / 1000 || .016);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(now * .001 + p.ph) * p.sway) * dt;
        p.rot += p.vr * dt;
        p.flip += p.vf * dt;
        if (p.y > h + 30) spawn(p, true);
        const sx = Math.cos(p.flip);
        ctx.globalAlpha = p.alpha;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const dpr = canvas.width / w;
        ctx.setTransform(dpr * Math.cos(p.rot) * sx, dpr * Math.sin(p.rot) * sx, -dpr * Math.sin(p.rot), dpr * Math.cos(p.rot), p.x * dpr, p.y * dpr);
        ctx.drawImage(sprites[p.kind], -p.size / 2, -p.size / 2, p.size, p.size);
      }
      const dpr = canvas.width / w;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    }
    function play() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); }
    function pause() { running = false; cancelAnimationFrame(raf); }
    return {
      start() {
        canvas = $('#ambientCanvas');
        if (!canvas || reduceMotion) return;
        ctx = canvas.getContext('2d');
        sprites = PETAL_SPRITES();
        resize();
        window.addEventListener('resize', resize);
        const n = window.innerWidth < 600 ? 14 : 22;
        for (let i = 0; i < n; i++) parts.push(spawn({}, false));
        play();
        document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));
      },
      pause, play
    };
  })();

  const FX = (() => {
    let canvas, ctx, w, h, raf, parts = [], rockets = [], launching = 0, running = false;
    const COLORS = ['#f7e7b0', '#e8cf8a', '#c9a14a', '#8b1a2b', '#c0392b', '#fffaf0', '#f2a516'];
    function ensure() {
      if (ctx) return;
      canvas = $('#fxCanvas');
      ctx = canvas.getContext('2d');
      resize();
      window.addEventListener('resize', resize);
    }
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function run() { if (!running) { running = true; raf = requestAnimationFrame(loop); } }
    function loop() {
      ctx.clearRect(0, 0, w, h);
      // rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.px = r.x; r.py = r.y;
        r.x += r.vx; r.y += r.vy; r.vy += .12;
        ctx.strokeStyle = 'rgba(255,230,170,.9)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(r.px, r.py); ctx.lineTo(r.x, r.y); ctx.stroke();
        if (r.vy >= -1.2) { explode(r.x, r.y); rockets.splice(i, 1); }
      }
      // particles
      ctx.globalCompositeOperation = 'lighter';
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life++;
        p.vx *= p.drag; p.vy = p.vy * p.drag + p.g;
        p.px = p.x; p.py = p.y;
        p.x += p.vx; p.y += p.vy;
        p.rot += p.vr;
        const fade = p.life > p.max * .7 ? 1 - (p.life - p.max * .7) / (p.max * .3) : 1;
        if (p.life > p.max || p.y > h + 40) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = clamp(fade, 0, 1);
        if (p.type === 'spark') {
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = p.c; ctx.lineWidth = p.s;
          ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
        } else {
          ctx.globalCompositeOperation = 'source-over';
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.life * p.spin));
          ctx.fillStyle = p.c;
          if (p.type === 'circle') { ctx.beginPath(); ctx.arc(0, 0, p.s / 2, 0, 6.283); ctx.fill(); }
          else if (p.type === 'petal') { ctx.beginPath(); ctx.ellipse(0, 0, p.s * .35, p.s * .7, 0, 0, 6.283); ctx.fill(); }
          else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      if (parts.length || rockets.length || launching) raf = requestAnimationFrame(loop);
      else { running = false; ctx.clearRect(0, 0, w, h); }
    }
    function explode(x, y) {
      const hue = pick([['#fff3c4', '#e8cf8a', '#c9a14a'], ['#ffb3a7', '#e2667a', '#c0392b'], ['#fffaf0', '#f7e7b0', '#f2a516']]);
      const n = 70;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-.05, .05);
        const sp = rand(2, 5.5);
        parts.push({ type: 'spark', x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: .05, drag: .975, c: pick(hue), s: rand(1.2, 2.4), life: 0, max: rand(55, 85), rot: 0, vr: 0 });
      }
    }
    return {
      burst(x, y, count = 40) {
        if (reduceMotion) return;
        ensure();
        for (let i = 0; i < count; i++) {
          const a = -Math.PI / 2 + rand(-1.4, 1.4);
          const sp = rand(3, 8.5);
          parts.push({
            type: pick(['petal', 'petal', 'circle', 'rect']), x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
            g: .16, drag: .975, c: pick(COLORS), s: rand(5, 10), life: 0, max: rand(90, 150), rot: Math.random() * 6, vr: rand(-.2, .2), spin: rand(.05, .2)
          });
        }
        run();
      },
      burstAt(el, count) {
        const r = el.getBoundingClientRect();
        this.burst(r.left + r.width / 2, r.top + r.height / 2, count);
      },
      confetti(count = 170) {
        if (reduceMotion) return;
        ensure();
        const origins = [[w / 2, h * .62], [-10, h * .8], [w + 10, h * .8]];
        for (let i = 0; i < count; i++) {
          const o = origins[i % 3];
          const base = o[0] < 0 ? -1.0 : o[0] > w ? -2.15 : -Math.PI / 2;
          const a = base + rand(-.55, .55);
          const sp = rand(7, 15);
          parts.push({
            type: pick(['rect', 'rect', 'circle', 'petal']), x: o[0], y: o[1], vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
            g: .22, drag: .985, c: pick(COLORS), s: rand(6, 11), life: 0, max: rand(160, 240), rot: Math.random() * 6, vr: rand(-.2, .2), spin: rand(.05, .2)
          });
        }
        run();
      },
      fireworks(duration = 9000) {
        if (reduceMotion) return;
        ensure();
        launching++;
        const endAt = performance.now() + duration;
        const fire = () => {
          if (performance.now() > endAt) { launching--; return; }
          rockets.push({ x: rand(w * .15, w * .85), y: h + 10, vx: rand(-1, 1), vy: -Math.sqrt(2 * .12 * rand(.5, .82) * h) });
          run();
          setTimeout(fire, rand(350, 700));
        };
        fire();
      }
    };
  })();

  /* ---------- 8. Scroll: reveal, parallax, timeline, active nav ---------- */
  const Reveal = (() => {
    let io;
    function onVisible(el) {
      el.classList.add('is-visible');
      $$('.reveal-line', el).forEach(l => l.classList.add('is-visible'));
      const svg = el.matches('.draw-svg') ? el : $('.draw-svg', el);
      if (svg) playDraw(svg);
      $$('.lotus', el).forEach(l => l.classList.add('is-bloomed'));
      if (el.matches('svg.lotus')) el.classList.add('is-bloomed');
    }
    return {
      start() {
        // Stagger children inside [data-stagger]
        $$('[data-stagger]').forEach(group => {
          $$(':scope > [data-reveal]', group).forEach((el, i) => el.style.setProperty('--d', (i * .08).toFixed(2) + 's'));
        });
        const targets = $$('[data-reveal], .hero__names, .portrait__art, .details__alpana, .hero__lotus, .save__lotus, .tl-item');
        if (!('IntersectionObserver' in window)) { targets.forEach(onVisible); return; }
        io = new IntersectionObserver(entries => {
          entries.forEach(en => { if (en.isIntersecting) { onVisible(en.target); io.unobserve(en.target); } });
        }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
        targets.forEach(el => io.observe(el));
      },
      observe(els) {
        if (!io) return; // not started yet: start() will pick these up
        els.forEach(el => io.observe(el));
      }
    };
  })();

  function initScrollEffects() {
    const parallax = reduceMotion ? [] : $$('[data-parallax]');
    const timeline = $('#timeline');
    let ticking = false;
    function update() {
      ticking = false;
      const vh = window.innerHeight;
      for (const el of parallax) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const speed = parseFloat(el.dataset.parallax) || 0;
        const off = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      }
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        const p = clamp((vh * .65 - r.top) / r.height, 0, 1);
        timeline.style.setProperty('--p', p.toFixed(3));
      }
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    // Bottom navigation highlight
    const links = $$('.bottom-nav__link');
    const pill = $('.bottom-nav__pill');
    const map = { home: 'home', invitation: 'home', couple: 'story', story: 'story', family: 'story', wishes: 'wishes', gallery: 'wishes', details: 'details', venue: 'details', 'save-date': 'details', rsvp: 'rsvp' };
    const setActive = key => {
      links.forEach((a, i) => {
        const on = a.dataset.nav === key;
        a.classList.toggle('is-active', on);
        if (on) { a.setAttribute('aria-current', 'true'); pill.style.setProperty('--i', i); } else a.removeAttribute('aria-current');
      });
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting && map[en.target.id]) setActive(map[en.target.id]); });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main > section').forEach(s => io.observe(s));
    }
  }

  /* ---------- 9. Countdown ---------- */
  const Countdown = (() => {
    const start = new Date(CONFIG.event.start).getTime();
    const end = new Date(CONFIG.event.end).getTime();
    let fired = false, last = {}, timer;
    const els = {};
    function parts() {
      const diff = Math.max(0, start - Date.now());
      return {
        days: Math.floor(diff / 864e5),
        hours: Math.floor((diff % 864e5) / 36e5),
        minutes: Math.floor((diff % 36e5) / 6e4),
        seconds: Math.floor((diff % 6e4) / 1e3)
      };
    }
    function render(force) {
      if (!els.days) return;
      const now = Date.now();
      const p = parts();
      Object.keys(p).forEach(k => {
        if (force || last[k] !== p[k]) {
          els[k].textContent = num(p[k], k === 'days' && p[k] > 99 ? 3 : 2);
          if (!force && !reduceMotion) { els[k].classList.remove('tick'); void els[k].offsetWidth; els[k].classList.add('tick'); }
          last[k] = p[k];
        }
      });
      const msg = $('#countMsg');
      const box = $('#countdown');
      if (now >= start && now < end) {
        msg.textContent = m('countLive');
        box.classList.add('is-live');
        if (!fired && opened) { fired = true; FX.fireworks(10000); }
      } else if (now >= end) {
        msg.textContent = m('countPast');
        box.classList.add('is-live');
        clearInterval(timer);
      } else msg.textContent = '';
    }
    return {
      init() {
        ['days', 'hours', 'minutes', 'seconds'].forEach(k => { els[k] = $(`[data-cd="${k}"]`); });
        render(true);
        timer = setInterval(() => render(false), 1000);
      },
      render,
      afterOpen() { render(true); }
    };
  })();

  /* ---------- 10. Save the date: calendar links and .ics ---------- */
  const Calendar = (() => {
    const s = new Date(CONFIG.event.start), e = new Date(CONFIG.event.end);
    const utc = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const esc = v => String(v).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const fold = line => {
      const out = [];
      while (line.length > 74) { out.push(line.slice(0, 74)); line = ' ' + line.slice(74); }
      out.push(line);
      return out.join('\r\n');
    };
    function ics() {
      const lines = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Lahiri Family//Bou-bhaat Reception//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        'UID:amartya-devopriya-boubhaat-20270131@lahiri-family',
        'DTSTAMP:' + utc(new Date()),
        'DTSTART:' + utc(s),
        'DTEND:' + utc(e),
        'SUMMARY:' + esc(CONFIG.event.title),
        'DESCRIPTION:' + esc(CONFIG.event.description),
        'LOCATION:' + esc(CONFIG.event.location),
        'URL:' + esc(location.href.split('#')[0]),
        'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc('Tomorrow: ' + CONFIG.event.title), 'END:VALARM',
        'BEGIN:VALARM', 'TRIGGER:-PT3H', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc('This evening: ' + CONFIG.event.title), 'END:VALARM',
        'END:VEVENT', 'END:VCALENDAR'
      ];
      return lines.map(fold).join('\r\n') + '\r\n';
    }
    function download() {
      const blob = new Blob([ics()], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Amartya-Devopriya-Reception.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast(m('calSaved'));
    }
    return {
      init() {
        const enc = encodeURIComponent;
        $('#calGoogle').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
          '&text=' + enc(CONFIG.event.title) + '&dates=' + utc(s) + '/' + utc(e) +
          '&details=' + enc(CONFIG.event.description) + '&location=' + enc(CONFIG.event.location) + '&ctz=Asia/Kolkata';
        $('#calOutlook').href = 'https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent' +
          '&subject=' + enc(CONFIG.event.title) + '&startdt=' + enc(s.toISOString()) + '&enddt=' + enc(e.toISOString()) +
          '&location=' + enc(CONFIG.event.location) + '&body=' + enc(CONFIG.event.description);
        $('#calApple').addEventListener('click', () => {
          if (isIOS) {
            toast(m('calIOS'), 4500);
            window.location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics());
          } else download();
        });
        $('#calDownload').addEventListener('click', download);
      }
    };
  })();

  /* ---------- 11. Map ---------- */
  function initMap() {
    const frame = $('#mapFrame');
    const q = encodeURIComponent(CONFIG.map.query);
    $('#mapDirections').href = 'https://www.google.com/maps/dir/?api=1&destination=' + q + '&travelmode=driving';
    $('#mapOpen').href = CONFIG.map.link;
    const load = () => { if (!frame.src) frame.src = 'https://maps.google.com/maps?q=' + q + '&z=16&output=embed'; };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(en => { if (en[0].isIntersecting) { load(); io.disconnect(); } }, { rootMargin: '400px 0px' });
      io.observe(frame);
    } else load();
  }

  /* ---------- 12. RSVP via WhatsApp ---------- */
  const RSVP = (() => {
    let form, lastUrl = '', lastAttend = 'yes';
    const field = id => $('#' + id).closest('.field');
    function setError(id, errId, text) {
      const f = field(id);
      f.classList.toggle('is-invalid', !!text);
      $('#' + errId).textContent = text || '';
      $('#' + id).setAttribute('aria-invalid', text ? 'true' : 'false');
    }
    function attendValue() { const r = $('input[name="attend"]:checked', form); return r ? r.value : ''; }
    function validate(focus = true) {
      let ok = true, first = null;
      const name = $('#rName').value.trim();
      const phone = $('#rPhone').value.trim();
      const digits = phone.replace(/\D/g, '');
      const attend = attendValue();
      const fail = (id, errId, key) => { setError(id, errId, m(key)); ok = false; if (!first) first = $('#' + id); };
      if (name.length < 2) fail('rName', 'rNameErr', 'errName'); else setError('rName', 'rNameErr', '');
      if (digits.length < 10 || digits.length > 13) fail('rPhone', 'rPhoneErr', 'errPhone'); else setError('rPhone', 'rPhoneErr', '');
      const attendErr = $('#rAttendErr');
      if (!attend) { attendErr.textContent = m('errAttend'); ok = false; if (!first) first = $('input[name="attend"]', form); } else attendErr.textContent = '';
      if (first && focus) first.focus();
      return ok;
    }
    function message() {
      const attend = attendValue();
      const lines = [m('rsvpHead'), m('rsvpWhen'), '',
        `*${m('rsvpName')}:* ${$('#rName').value.trim()}`,
        `*${m('rsvpPhone')}:* ${$('#rPhone').value.trim()}`];
      lines.push(`*${m('rsvpAttend')}:* ${attend === 'yes' ? '✅ ' + m('rsvpYes') : '🙏 ' + m('rsvpNo')}`);
      const msg = $('#rMsg').value.trim();
      if (msg) lines.push('', `*${m('rsvpMsg')}:* ${msg}`);
      return lines.join('\n');
    }
    return {
      init() {
        form = $('#rsvpForm');
        $$('input[name="attend"]', form).forEach(r => r.addEventListener('change', () => { $('#rAttendErr').textContent = ''; }));
        ['rName', 'rPhone'].forEach(id => $('#' + id).addEventListener('input', () => {
          if (field(id).classList.contains('is-invalid')) setError(id, id + 'Err', '');
        }));
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (!validate()) return;
          const btn = $('#rsvpSubmit');
          btn.classList.add('is-loading');
          btn.disabled = true;
          lastAttend = attendValue();
          lastUrl = waLink(message());
          setTimeout(() => {
            btn.classList.remove('is-loading');
            btn.disabled = false;
            form.hidden = true;
            const done = $('#rsvpDone');
            done.hidden = false;
            done.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
            $('#rsvpDoneText').textContent = m(lastAttend === 'yes' ? 'doneYes' : 'doneNo');
            $('#rsvpFallback').href = lastUrl;
            FX.confetti(70);
            setTimeout(() => { window.location.href = lastUrl; }, 450);
          }, 500);
        });
        $('#rsvpAgain').addEventListener('click', () => {
          form.reset();
          $('#rsvpDone').hidden = true;
          form.hidden = false;
          $('#rName').focus();
        });
      },
      relabel() {
        if (!form) return;
        if (!$('#rsvpDone').hidden) $('#rsvpDoneText').textContent = m(lastAttend === 'yes' ? 'doneYes' : 'doneNo');
        if ($$('.field__error', form).some(el => el.textContent)) validate(false);
      }
    };
  })();

  /* ---------- 13. Gallery & lightbox ----------
     Shows the illustrations until the couple's photos (photo1.jpg, photo2.jpg …) are found. */
  const Gallery = (() => {
    let index = 0, lastFocus = null, startX = 0, startY = 0, dx = 0, dragging = false, photoMode = false;
    let items = CONFIG.gallery.illustrations;
    const PHOTO_LAYOUT = ['tall'];  // every photo gets a tall (portrait) frame
    const lb = $('#lightbox');
    const media = $('#lbMedia');
    const fsSupported = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);

    // Caption helpers work for illustrations ({title, text}) and photos ({caption})
    const capOf = it => {
      if (!it.caption) return '';
      return typeof it.caption === 'string' ? it.caption : (it.caption[lang] || it.caption.en || '');
    };
    const titleOf = it => (photoMode ? (capOf(it) || m('couple')) : it.title[lang]);
    const textOf = it => (photoMode ? (capOf(it) ? m('couple') : '') : it.text[lang]);
    const labelOf = (it, i) => (photoMode ? `${m('couple')} — ${m('photoWord')} ${num(i + 1, 1)}${capOf(it) ? ': ' + capOf(it) : ''}` : `${it.title[lang]}: ${it.text[lang]}`);

    function mediaHTML(item, large, i) {
      if (item.src) return `<img src="${item.src}" alt="${labelOf(item, i)}" ${large ? '' : 'loading="lazy"'} decoding="async">`;
      let html = ART[item.art]({});
      if (item.art === 'lotus') html = html.replace('class="art lotus"', 'class="art lotus is-bloomed"');
      return html;
    }
    function build() {
      const grid = $('#galleryGrid');
      grid.innerHTML = items.map((it, i) => `
        <li class="g-item ${it.layout ? 'g-item--' + it.layout : ''} ${it.src ? 'g-item--photo' : ''}" data-reveal="scale" style="--d:${(i % 4) * .08}s">
          <button type="button" class="g-item__btn" data-index="${i}" aria-label="${labelOf(it, i)}">
            ${it.src ? mediaHTML(it, false, i) : `<span class="g-item__art">${mediaHTML(it, false, i)}</span>`}
            <span class="g-item__cap">${photoMode ? capOf(it) : it.title[lang]}</span>
          </button>
        </li>`).join('');
      $$('.g-item__btn', grid).forEach(b => b.addEventListener('click', () => open(Number(b.dataset.index))));
      return $$('.g-item', grid);
    }
    function show(dir) {
      const it = items[index];
      media.innerHTML = mediaHTML(it, true, index);
      media.classList.toggle('is-photo', !!it.src);
      media.classList.remove('slide-in-left', 'slide-in-right');
      if (dir) { void media.offsetWidth; media.classList.add(dir > 0 ? 'slide-in-right' : 'slide-in-left'); }
      $('#lbTitle').textContent = titleOf(it);
      $('#lbText').textContent = textOf(it);
      $('#lbCount').textContent = num(index + 1, 1) + ' / ' + num(items.length, 1);
    }
    function open(i) {
      index = i;
      lastFocus = document.activeElement;
      lb.hidden = false;
      body.style.overflow = 'hidden';
      show(0);
      $('#lbClose').focus();
      Ambient.pause();
    }
    function close() {
      if (document.fullscreenElement || document.webkitFullscreenElement) exitFs();
      lb.hidden = true;
      body.style.overflow = '';
      Ambient.play();
      if (lastFocus) lastFocus.focus();
    }
    function go(step) { index = (index + step + items.length) % items.length; show(step); }
    function enterFs() { (lb.requestFullscreen || lb.webkitRequestFullscreen).call(lb); }
    function exitFs() { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }

    // Look for photo1 first; if it exists, look for the rest four at a time, stopping at the first missing number
    async function findPhotos() {
      const cfg = CONFIG.gallery.photos;
      const first = await probe(cfg.prefix + 1);
      if (!first) return [];
      const found = [first];
      for (let n = 2; n <= cfg.max; n += 4) {
        const batch = [];
        for (let k = n; k < n + 4 && k <= cfg.max; k++) batch.push(probe(cfg.prefix + k));
        const urls = await Promise.all(batch);
        for (const u of urls) { if (!u) return found; found.push(u); }
      }
      return found;
    }
    function usePhotos(urls) {
      if (!urls.length) return;
      photoMode = true;
      items = urls.map((src, i) => ({ src, layout: PHOTO_LAYOUT[i % PHOTO_LAYOUT.length], caption: CONFIG.gallery.photos.captions[i + 1] || null }));
      const title = $('#galleryTitle'), sub = $('#gallery .section-sub');
      title.dataset.i18n = 'gallery.titlePhotos';
      sub.dataset.i18n = 'gallery.subPhotos';
      title.innerHTML = t('gallery.titlePhotos');
      sub.innerHTML = t('gallery.subPhotos');
      Reveal.observe(build());
    }

    return {
      init() {
        const listed = CONFIG.gallery.photos.files || [];
        if (listed.length) {
          usePhotos(listed); // show the couple's photos right away
        } else {
          build();
          // Check for photos when the guest gets close to the gallery
          const section = $('#gallery');
          const check = () => findPhotos().then(usePhotos);
          if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(en => { if (en[0].isIntersecting) { io.disconnect(); check(); } }, { rootMargin: '1600px 0px' });
            io.observe(section);
          } else check();
        }

        $('#lbClose').addEventListener('click', close);
        $('#lbPrev').addEventListener('click', () => go(-1));
        $('#lbNext').addEventListener('click', () => go(1));
        const fsBtn = $('#lbFull');
        if (!fsSupported) fsBtn.hidden = true;
        fsBtn.addEventListener('click', () => {
          if (document.fullscreenElement || document.webkitFullscreenElement) exitFs(); else enterFs();
        });
        document.addEventListener('keydown', e => {
          if (lb.hidden) return;
          if (e.key === 'Escape') close();
          else if (e.key === 'ArrowRight') go(1);
          else if (e.key === 'ArrowLeft') go(-1);
          else if (e.key === 'Tab') { // keep focus inside the viewer
            const f = $$('button:not([hidden])', lb);
            const first = f[0], lastEl = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
            else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
          }
        });
        // Swipe left / right
        const stage = $('#lbStage');
        stage.addEventListener('touchstart', e => {
          if (e.touches.length !== 1) return;
          startX = e.touches[0].clientX; startY = e.touches[0].clientY; dx = 0; dragging = true;
          media.classList.add('is-dragging');
        }, { passive: true });
        stage.addEventListener('touchmove', e => {
          if (!dragging) return;
          dx = e.touches[0].clientX - startX;
          const dy = e.touches[0].clientY - startY;
          if (Math.abs(dy) > Math.abs(dx) * 1.5) return;
          media.style.transform = `translate3d(${dx}px,0,0) rotate(${dx / 40}deg)`;
        }, { passive: true });
        stage.addEventListener('touchend', () => {
          if (!dragging) return;
          dragging = false;
          media.classList.remove('is-dragging');
          media.style.transform = '';
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        });
        stage.addEventListener('click', e => { if (e.target === stage) close(); });
      },
      relabel() {
        const grid = $('#galleryGrid');
        if (!grid || !grid.children.length) return;
        $$('.g-item__btn', grid).forEach(b => {
          const i = Number(b.dataset.index), it = items[i];
          b.setAttribute('aria-label', labelOf(it, i));
          $('.g-item__cap', b).textContent = photoMode ? capOf(it) : it.title[lang];
          const img = $('img', b);
          if (img) img.alt = labelOf(it, i);
        });
        if (!lb.hidden) show(0);
      }
    };
  })();

  /* ---------- 14. Guest book ---------- */
  const Wishes = (() => {
    const KEY = 'ad-wishes-v1';
    let list = [];
    function render(newest) {
      const ul = $('#wishList');
      if (!ul) return;
      ul.innerHTML = '';
      list.slice().reverse().forEach((w, i) => {
        const li = document.createElement('li');
        li.className = 'wish';
        if (!(newest && i === 0)) li.style.animation = 'none';
        const p = document.createElement('p');
        p.className = 'wish__text';
        p.textContent = '“' + w.wish + '”';
        const meta = document.createElement('div');
        meta.className = 'wish__meta';
        const who = document.createElement('span');
        who.textContent = '— ' + w.name;
        const when = document.createElement('time');
        const d = new Date(w.ts);
        when.dateTime = d.toISOString();
        try { when.textContent = d.toLocaleDateString(lang === 'bn' ? 'bn-IN' : 'en-IN', { day: 'numeric', month: 'short' }); } catch (e) { when.textContent = ''; }
        meta.append(who, when);
        li.append(p, meta);
        ul.appendChild(li);
      });
      $('#wishEmpty').hidden = list.length > 0;
    }
    return {
      init() {
        list = store.get(KEY, []);
        if (!Array.isArray(list)) list = [];
        render();
        const form = $('#wishForm');
        form.addEventListener('submit', e => {
          e.preventDefault();
          const name = $('#wName').value.trim();
          const wish = $('#wText').value.trim();
          const err = $('#wErr');
          if (name.length < 2 || wish.length < 2) { err.textContent = m('errWish'); (name.length < 2 ? $('#wName') : $('#wText')).focus(); return; }
          err.textContent = '';
          list.push({ name: name.slice(0, 60), wish: wish.slice(0, 400), ts: Date.now() });
          store.set(KEY, list);
          render(true);
          form.reset();
          toast(m('wishSaved'));
          FX.confetti(50);
          const url = waLink(`${m('wishHead')}\n\n“${wish}”\n\n— ${name}`);
          setTimeout(() => { window.location.href = url; }, 600);
        });
      },
      render: () => render(false)
    };
  })();

  /* ---------- 15. Music: floating player, your own song, built-in raga, sound effects ---------- */
  const Music = (() => {
    let ctx, master, comp, bus, sfxBus, audioEl = null, mode = 'synth';
    let playing = false, started = false, muted = false, vol = CONFIG.music.volume, timer = null, resumeOnShow = false;
    let nextPluck = 0, pluckIdx = 0, nextNote = 0, phrase = [], idx = 2, lastF = 0;
    const SA = 138.59; // C#3 — drone tonic
    const MSA = SA * 2; // melody tonic
    const SCALE = [3 / 4, 5 / 6, 1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2]; // Bhupali: S R G P D across octaves
    const DRONE = [SA * 3 / 4, SA, SA, SA / 2]; // Pa – Sa – Sa – low Sa
    const fab = $('#musicToggle'), more = $('#musicMore'), panel = $('#musicPanel'), muteBtn = $('#musicMute'), volIn = $('#musicVol');

    function impulse(seconds, decay) {
      const rate = ctx.sampleRate, len = Math.floor(rate * seconds);
      const buf = ctx.createBuffer(2, len, rate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      return buf;
    }
    function build() {
      if (ctx) return true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* not supported */ }
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.ratio.value = 3;
      master.connect(comp); comp.connect(ctx.destination);
      bus = ctx.createGain();
      const dry = ctx.createGain(); dry.gain.value = .75;
      const rev = ctx.createConvolver(); rev.buffer = impulse(3.4, 2.4);
      const wet = ctx.createGain(); wet.gain.value = .5;
      bus.connect(dry); dry.connect(master);
      bus.connect(rev); rev.connect(wet); wet.connect(master);
      sfxBus = ctx.createGain(); sfxBus.gain.value = .9;
      sfxBus.connect(comp);
      const sfxRev = ctx.createGain(); sfxRev.gain.value = .35;
      sfxBus.connect(sfxRev); sfxRev.connect(rev);
      return true;
    }
    function noiseBuffer(sec) {
      const len = Math.floor(ctx.sampleRate * sec), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      return buf;
    }

    // --- Built-in raga instrumental ---
    function pluck(f, t) {
      const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
      o1.type = 'sawtooth'; o2.type = 'sawtooth';
      o1.frequency.value = f; o2.frequency.value = f * 2.004;
      g2.gain.value = .22;
      lp.type = 'lowpass'; lp.Q.value = 3;
      lp.frequency.setValueAtTime(2400, t); lp.frequency.exponentialRampToValueAtTime(420, t + 3.6);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.045, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 4.6);
      o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(bus);
      o1.start(t); o2.start(t); o1.stop(t + 4.7); o2.stop(t + 4.7);
    }
    function bow(f0, f1, t, dur) {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator();
      o.type = 'sawtooth'; o2.type = 'triangle';
      const glide = Math.min(.24, dur * .3);
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + glide);
      o2.frequency.setValueAtTime(f0 * 1.002, t); o2.frequency.exponentialRampToValueAtTime(f1 * 1.002, t + glide);
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = rand(4.8, 5.6);
      lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f1 * .006, t + dur * .7);
      lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1900; lp.Q.value = .7;
      const pk = ctx.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 950; pk.Q.value = 1.3; pk.gain.value = 5;
      const g = ctx.createGain();
      const peak = .05;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(peak, t + .28);
      g.gain.linearRampToValueAtTime(peak * .72, t + dur);
      g.gain.linearRampToValueAtTime(0, t + dur + .65);
      const mix = ctx.createGain(); mix.gain.value = .45;
      o.connect(lp); o2.connect(mix); mix.connect(lp); lp.connect(pk); pk.connect(g); g.connect(bus);
      [o, o2, lfo].forEach(n => { n.start(t); n.stop(t + dur + .75); });
    }
    function makePhrase() {
      const len = 4 + Math.floor(Math.random() * 4);
      const out = [];
      for (let i = 0; i < len; i++) {
        idx = clamp(idx + pick([-2, -1, -1, 1, 1, 2, -1, 1]), 0, SCALE.length - 1);
        out.push({ i: idx, d: pick([.75, 1.05, 1.05, 1.4, 1.9]) });
      }
      idx = pick([2, 5, 4, 7]);
      out.push({ i: idx, d: rand(2.6, 3.4) });
      return out;
    }
    function schedule() {
      const horizon = ctx.currentTime + 1.6;
      if (nextPluck < ctx.currentTime) nextPluck = ctx.currentTime + .1;
      if (nextNote < ctx.currentTime) nextNote = ctx.currentTime + .5;
      while (nextPluck < horizon) { pluck(DRONE[pluckIdx % 4], nextPluck); pluckIdx++; nextPluck += 1.25; }
      while (nextNote < horizon) {
        if (!phrase.length) { phrase = makePhrase(); nextNote += rand(1.6, 3.2); continue; }
        const n = phrase.shift();
        const f = MSA * SCALE[n.i];
        bow(lastF || f, f, nextNote, n.d);
        lastF = f;
        nextNote += n.d;
      }
    }
    function startTimer() { if (mode === 'synth' && !timer) { schedule(); timer = setInterval(schedule, 300); } }
    function stopTimer() { clearInterval(timer); timer = null; }
    function fadeTo(v, time = .4) { if (master) master.gain.setTargetAtTime(v, ctx.currentTime, time); }

    // --- Sound effects for the interactive moments ---
    const SFX = {
      bell(t) { // temple bell when the tassel is pulled
        [[1, .22, 3.2], [2.01, .1, 2.2], [2.76, .08, 1.6], [4.07, .05, 1.1], [5.4, .03, .8]].forEach(([r, a, d]) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.frequency.value = 659 * r;
          g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(a, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + d);
          o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + d + .05);
        });
      },
      chime(t) { // soft chime for Shubhodrishti
        [1046.5, 1318.5, 1568, 2093].forEach((f, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain(), s = t + i * .09;
          o.type = 'sine'; o.frequency.value = f;
          g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(.08, s + .01); g.gain.exponentialRampToValueAtTime(.0001, s + 1.6);
          o.connect(g); g.connect(sfxBus); o.start(s); o.stop(s + 1.7);
        });
      },
      crack(t) { // wax seal breaking
        const n = ctx.createBufferSource(); n.buffer = noiseBuffer(.25);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = .9;
        const g = ctx.createGain();
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + .2);
        n.connect(bp); bp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + .25);
        this.chime(t + .15);
      },
      strike(t) { // a match lighting the diya
        const n = ctx.createBufferSource(); n.buffer = noiseBuffer(.7);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = .7;
        bp.frequency.setValueAtTime(3500, t); bp.frequency.exponentialRampToValueAtTime(600, t + .6);
        const g = ctx.createGain();
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.28, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + .65);
        n.connect(bp); bp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + .7);
      },
      conch(t) { // shankha call
        const dur = 2.2, f = 311;
        const o = ctx.createOscillator(), o2 = ctx.createOscillator();
        o.type = 'sawtooth'; o2.type = 'sawtooth';
        o.frequency.setValueAtTime(f * .93, t); o.frequency.exponentialRampToValueAtTime(f, t + .35);
        o2.frequency.setValueAtTime(f * .93 * 1.004, t); o2.frequency.exponentialRampToValueAtTime(f * 1.004, t + .35);
        const lfo = ctx.createOscillator(), lg = ctx.createGain();
        lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(3, t + .9);
        lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 760; bp.Q.value = 1.1;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.32, t + .4);
        g.gain.setValueAtTime(.32, t + dur - .5); g.gain.linearRampToValueAtTime(0, t + dur);
        const breath = ctx.createBufferSource(); breath.buffer = noiseBuffer(dur);
        const bbp = ctx.createBiquadFilter(); bbp.type = 'bandpass'; bbp.frequency.value = 1400; bbp.Q.value = .8;
        const bg = ctx.createGain(); bg.gain.value = .035;
        o.connect(bp); o2.connect(bp); bp.connect(lp); lp.connect(g); g.connect(sfxBus);
        breath.connect(bbp); bbp.connect(bg); bg.connect(g);
        [o, o2, lfo, breath].forEach(n => { n.start(t); n.stop(t + dur + .05); });
      }
    };

    function ui() {
      fab.classList.toggle('is-playing', playing);
      fab.setAttribute('aria-pressed', String(playing));
      fab.setAttribute('aria-label', m(playing ? 'musicPause' : 'musicPlay'));
      $('use', muteBtn).setAttribute('href', muted || vol === 0 ? '#i-mute' : '#i-vol');
      muteBtn.setAttribute('aria-label', m(muted ? 'musicUnmute' : 'musicMute'));
    }
    function play() {
      if (!ctx) return;
      // Start the song first, while we are still inside the guest's tap (needed on iPhone)
      if (mode === 'file' && audioEl) audioEl.play().catch(() => {});
      const resume = ctx.resume ? ctx.resume() : Promise.resolve();
      Promise.resolve(resume).then(() => { startTimer(); fadeTo(muted ? 0 : vol, .6); });
      playing = true; ui();
    }
    function pause() {
      if (!ctx) return;
      fadeTo(0, .15);
      playing = false; ui();
      setTimeout(() => {
        if (playing) return;
        if (audioEl) audioEl.pause();
        stopTimer();
      }, 350);
    }
    function useBuiltIn() {
      mode = 'synth';
      if (audioEl) { audioEl.pause(); audioEl.removeAttribute('src'); }
      audioEl = null;
      api.relabel();
      if (playing) startTimer();
    }
    // Try music.mp3, then music.m4a … and fall back to the built-in raga if none exist
    function loadOwnSong() {
      const files = CONFIG.music.files || [];
      if (!files.length) return;
      let fi = 0;
      audioEl = new Audio();
      audioEl.loop = true;
      audioEl.preload = 'auto';
      audioEl.setAttribute('playsinline', '');
      audioEl.addEventListener('error', () => {
        fi++;
        if (fi < files.length) { audioEl.src = files[fi]; if (playing) audioEl.play().catch(() => {}); }
        else useBuiltIn();
      });
      try {
        const src = ctx.createMediaElementSource(audioEl);
        src.connect(master);
        mode = 'file';
        audioEl.src = files[0];
      } catch (e) { useBuiltIn(); }
    }

    // Your own sound effects (e.g. conch.mp3), decoded once so they play instantly on tap
    const customSounds = {}; // kind -> AudioBuffer, or null if not found
    const playing$ = {};     // kind -> currently playing source (so repeated taps restart it)
    function decode(arrayBuffer) {
      return new Promise((resolve, reject) => {
        const p = ctx.decodeAudioData(arrayBuffer, resolve, reject); // callback form for older Safari
        if (p && p.then) p.then(resolve, reject);
      });
    }
    async function loadCustomSounds() {
      const cfg = CONFIG.sounds || {};
      for (const kind of Object.keys(cfg)) {
        if (kind in customSounds) continue;
        customSounds[kind] = null;
        for (const file of cfg[kind].files || []) {
          try {
            const res = await fetch(file, { cache: 'force-cache' });
            if (!res.ok) continue;
            customSounds[kind] = await decode(await res.arrayBuffer());
            break;
          } catch (e) { /* try the next file name */ }
        }
      }
    }
    function playCustom(kind) {
      const buf = customSounds[kind];
      if (!buf) return false;
      if (playing$[kind]) { try { playing$[kind].stop(); } catch (e) { /* already stopped */ } }
      const src = ctx.createBufferSource(), g = ctx.createGain();
      src.buffer = buf;
      g.gain.value = (CONFIG.sounds[kind] && CONFIG.sounds[kind].volume) || 1;
      src.connect(g); g.connect(sfxBus);
      src.start(ctx.currentTime + .02);
      playing$[kind] = src;
      src.onended = () => { if (playing$[kind] === src) playing$[kind] = null; };
      return true;
    }

    const api = {
      start() {
        if (started) return;
        started = true;
        if (!build()) return;
        loadOwnSong();
        loadCustomSounds();
        nextPluck = ctx.currentTime + .15;
        nextNote = ctx.currentTime + 3;
        play();
        master.gain.setValueAtTime(0, ctx.currentTime);
        master.gain.linearRampToValueAtTime(muted ? 0 : vol, ctx.currentTime + 3);
        api.relabel();
      },
      sfx(kind) {
        if (!build() || muted) return;
        if (ctx.state !== 'running' && ctx.resume) ctx.resume();
        if (playCustom(kind)) return;          // your own file, if uploaded
        if (SFX[kind]) SFX[kind](ctx.currentTime + .03); // otherwise the built-in sound
      },
      relabel() {
        const title = mode === 'file' ? CONFIG.music.title : CONFIG.music.builtInTitle;
        $('#musicTitle').textContent = title[lang];
        ui();
      },
      init() {
        volIn.value = Math.round(vol * 100);
        fab.addEventListener('click', () => { if (!started) api.start(); else if (playing) pause(); else play(); });
        more.addEventListener('click', () => {
          const show = panel.hidden;
          panel.hidden = !show;
          more.setAttribute('aria-expanded', String(show));
        });
        document.addEventListener('click', e => {
          if (!panel.hidden && !e.target.closest('#music')) { panel.hidden = true; more.setAttribute('aria-expanded', 'false'); }
        });
        muteBtn.addEventListener('click', () => {
          muted = !muted;
          if (!muted && vol === 0) { vol = .5; volIn.value = 50; }
          fadeTo(muted || !playing ? 0 : vol, .08);
          ui();
        });
        volIn.addEventListener('input', () => {
          vol = volIn.value / 100;
          if (vol > 0 && muted) muted = false;
          if (playing) fadeTo(muted ? 0 : vol, .05);
          ui();
        });
        // Be polite: pause when the guest switches apps, resume when they return
        document.addEventListener('visibilitychange', () => {
          if (document.hidden && playing) { resumeOnShow = true; pause(); }
          else if (!document.hidden && resumeOnShow) { resumeOnShow = false; play(); }
        });
        api.relabel();
      }
    };
    return api;
  })();

  /* ---------- 15b. Interactive moments: seal, Shubhodrishti, diya, shankha ---------- */
  function initMoments() {
    // Break the wax seal to open the invitation card
    const env = $('#envelope'), card = $('#invCard'), seal = $('#sealBtn');
    seal.addEventListener('click', () => {
      if (!env.classList.contains('is-sealed')) return;
      Music.sfx('crack');
      FX.burstAt(seal, 45);
      seal.setAttribute('aria-expanded', 'true');
      const full = card.scrollHeight;
      card.style.maxHeight = card.offsetHeight + 'px';
      env.classList.remove('is-sealed');
      env.classList.add('is-open');
      requestAnimationFrame(() => requestAnimationFrame(() => { card.style.maxHeight = full + 'px'; }));
      setTimeout(() => {
        card.style.maxHeight = 'none';
        env.classList.add('is-done');
      }, reduceMotion ? 50 : 1600);
    });

    // Shubhodrishti: lower the betel leaves to reveal the bride
    const veil = $('#veilBtn');
    veil.addEventListener('click', () => {
      if (veil.classList.contains('is-open')) return;
      veil.classList.add('is-open');
      Music.sfx('chime');
      FX.burstAt(veil, 50);
      $('#veilNote').hidden = false;
      setTimeout(() => veil.classList.add('is-done'), reduceMotion ? 50 : 1500);
    });

    // Light a diya in memory of Late Soumen Roy (remembered on this phone)
    const diya = $('#diyaBtn');
    const light = (withEffects) => {
      diya.classList.add('is-lit');
      diya.setAttribute('aria-pressed', 'true');
      $('#diyaHint').hidden = true;
      $('#diyaLit').hidden = false;
      if (withEffects) { Music.sfx('strike'); store.set('ad-diya', true); }
    };
    if (store.get('ad-diya', false)) light(false);
    diya.addEventListener('click', () => { if (!diya.classList.contains('is-lit')) light(true); });

    // Blow the shankha
    $$('.hero__shankha').forEach(btn => btn.addEventListener('click', () => {
      Music.sfx('conch');
      btn.classList.remove('is-blowing');
      void btn.offsetWidth;
      btn.classList.add('is-blowing');
      FX.burstAt(btn, 36);
      setTimeout(() => btn.classList.remove('is-blowing'), 1700);
    }));
  }

  /* ---------- 16. Start ---------- */
  function init() {
    renderArt();
    initLanguage();
    Gallery.init();
    Countdown.init();
    Calendar.init();
    initMap();
    RSVP.init();
    Wishes.init();
    Music.init();
    initMoments();
    loadPortraits();
    applyLanguage();
    initScrollEffects();
    initIntro();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
