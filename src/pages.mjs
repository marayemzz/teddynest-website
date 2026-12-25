import { words } from './layout.mjs';
import { stages, num, heading, stageJourney, activities, trust, day, admissionSteps, faq, visit, cta, pageHero } from './sections.mjs';

const star = '<span class="req" aria-hidden="true">*</span>';
const field = (id, label, control, req = true, hint = '') =>
  `<div class="field"><label for="${id}">${label}${req ? star : ''}</label>${control}${hint ? `<p class="hint">${hint}</p>` : ''}<p class="err" id="${id}-err" role="alert"></p></div>`;
const input = (id, type, ph, req = true, extra = '') =>
  `<input id="${id}" name="${id}" type="${type}" placeholder="${ph}" ${req ? 'required' : ''} aria-describedby="${id}-err" ${extra}>`;
const select = (id, ph, opts, req = true) =>
  `<select id="${id}" name="${id}" ${req ? 'required' : ''} aria-describedby="${id}-err"><option value="">${ph}</option>${opts.map((o) => `<option>${o}</option>`).join('')}</select>`;
const chips = (name, label, opts, checked = 0) =>
  `<fieldset class="field chips"><legend>${label}</legend><div>${opts.map(([v, l], i) => `<label class="chip"><input type="radio" name="${name}" value="${v}" ${i === checked ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>`;
const stageOpts = (t) => stages.map((s) => [s.id, t(s.en, s.ar)]);
const messages = (t) => `data-msg='${JSON.stringify({
  req: t('Please fill in this field.', 'يرجى ملء هذا الحقل.'), email: t('Enter a valid email address.', 'أدخل بريدًا إلكترونيًا صحيحًا.'),
  tel: t('Enter a valid phone number.', 'أدخل رقم هاتف صحيحًا.'), future: t('Choose a date from tomorrow on, Sunday to Thursday.', 'اختر تاريخًا من الغد، من الأحد إلى الخميس.'), past: t('The date of birth can’t be in the future.', 'لا يمكن أن يكون تاريخ الميلاد في المستقبل.'), check: t('Please tick the box to continue.', 'يرجى تحديد المربع للمتابعة.') })}'`;
const check = (id, label) => `<div class="field"><label class="check"><input type="checkbox" id="${id}" name="${id}" required aria-describedby="${id}-err"><span>${label}</span></label><p class="err" id="${id}-err" role="alert"></p></div>`;
const formHead = (t, kicker, title, text) => `<div class="head"><p class="kicker r">${kicker}</p><h1 class="title sub quiet r">${words(title)}</h1><p class="lead r">${text}</p></div>`;
const cards = (list, cls) => `<div class="grid ${cls}">${list.map(([id, a, b], i) => `<div class="card info r" ${id ? `id="${id}"` : ''} style="--i:${i}"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`;

const home = {
  slug: '', title: ['TeddyNest', 'TeddyNest'],
  desc: ['A warm, play-filled beginning where children can explore, create and grow with confidence.', 'بداية دافئة مليئة باللعب، يستكشف فيها الأطفال ويبدعون وينمون بثقة.'],
  body: (h) => {
    const { t, img, btn, art } = h;
    const alts = [t('An educator with children at a sand table', 'معلمة مع أطفال حول طاولة الرمل'), t('Children build with colourful bricks', 'أطفال يبنون بالمكعبات الملونة'), t('Two smiling children', 'طفلان مبتسمان'), t('Children build a wooden castle', 'أطفال يبنون قلعة خشبية'), t('An educator helps a girl with letters', 'معلمة تساعد طفلة في الحروف'), t('Children run in the garden', 'أطفال يركضون في الحديقة')];
    const strip = (hidden) => `<div class="strip-set" ${hidden ? 'aria-hidden="true"' : ''}>${alts.map((a, i) => `<div class="shot tint-${i + 1}">${img('hero-' + (i + 1), hidden ? '' : a, 560, 607, 'loading="eager"')}</div>`).join('')}</div>`;
    return `
<section class="hero">
  <div class="wrap">
    <div class="hero-copy">
      <h1><span class="h-light">${words(t('Their first big world', 'عالمهم الكبير الأول'))}</span> <span class="h-black">${words(t('Starts Here', 'يبدأ من هنا'))}</span></h1>
      <span class="deco deco-a" aria-hidden="true">${art('sparkle')}</span><span class="deco deco-b" aria-hidden="true">${art('leaf')}</span>
    </div>
    <p class="lead">${t('A warm, play-filled beginning where children can explore, create and grow with confidence.', 'بداية دافئة مليئة باللعب، يستكشف فيها الأطفال ويبدعون وينمون بثقة.')}</p>
    <div class="row center">${btn('book-tour', t('Book a school tour', 'احجز زيارة'))}${btn('programs', t('Explore programs', 'استكشف البرامج'), 'secondary')}</div>
    <div class="strip"><div class="strip-track">${strip(false)}${strip(true)}</div></div>
  </div>
</section>
${stageJourney(h)}${activities(h)}${trust(h)}${day(h)}${admissionSteps(h)}${faq(h)}${visit(h)}`;
  },
};

const school = {
  slug: 'our-school', title: ['Our school', 'مدرستنا'],
  desc: ['A bilingual nursery and kindergarten concept in New Cairo.', 'تصور لحضانة وروضة ثنائية اللغة في القاهرة الجديدة.'],
  body: (h) => {
    const { t, img, btn } = h;
    return `${pageHero(h, { kicker: t('Our school', 'مدرستنا'), title: t('A strong foundation for early learning', 'أساس قوي للتعلم المبكر'), text: t('TeddyNest is a bilingual nursery and kindergarten concept in New Cairo, combining play-based learning with supportive routines and care.', 'تيدي نست تصور لحضانة وروضة ثنائية اللغة في القاهرة الجديدة، تجمع بين التعلم باللعب والروتين الداعم والرعاية.'), actions: btn('book-tour', t('Book a school tour', 'احجز زيارة')) + btn('programs', t('Explore programs', 'استكشف البرامج'), 'secondary'), photo: 'photo-nursery', alt: t(...stages[0].alt) })}
<section class="sec" id="approach"><div class="wrap">
  ${heading(t('Learning, care and development', 'التعلم والرعاية والنمو'), t('We support each child’s social, emotional, physical and cognitive development through purposeful experiences.', 'ندعم النمو الاجتماعي والعاطفي والجسدي والمعرفي لكل طفل من خلال تجارب هادفة.'), t('Our approach', 'نهجنا'))}
  ${cards([['', t('Our mission', 'رسالتنا'), t('Provide a safe, inclusive environment where children can explore, communicate and become more independent.', 'توفير بيئة آمنة وشاملة يستكشف فيها الأطفال ويتواصلون ويزدادون استقلالًا.')], ['', t('Our vision', 'رؤيتنا'), t('Support confident learners who are prepared for their next stage of education.', 'دعم متعلمين واثقين ومستعدين لمرحلتهم التعليمية التالية.')]], 'g2')}
  <div class="split media-first"><div class="ph mask r">${img('photo-kg1', t(...stages[2].alt), 1122, 728)}</div>${heading(t('Learning in Arabic and English', 'التعلم بالعربية والإنجليزية'), t('Stories, conversation, songs and play introduce both languages in meaningful everyday contexts. Educators adapt activities to children’s development and language needs.', 'تقدم القصص والمحادثة والأغاني واللعب اللغتين في مواقف يومية ذات معنى. ويكيّف المعلمون الأنشطة وفق نمو الأطفال واحتياجاتهم اللغوية.'))}</div>
</div></section>
${trust(h)}
<section class="sec" id="policies"><div class="wrap" id="safety">
  ${heading(t('Safety and settling in', 'السلامة والتأقلم'), t('Our proposed care procedures prioritize children’s wellbeing and clear communication with families.', 'تضع إجراءات الرعاية المقترحة سلامة الأطفال والتواصل الواضح مع الأسر في المقام الأول.'), t('Wellbeing', 'الرفاه'))}
  ${cards([['', t('Health & illness', 'الصحة والمرض'), t('Families report illness and absences; staff contact guardians if a child becomes unwell.', 'تبلغ الأسر عن المرض والغياب، ويتواصل الفريق مع ولي الأمر إذا شعر الطفل بالتعب.')], ['', t('Authorized collection', 'الاستلام المصرّح به'), t('Children are released only to approved adults. Changes must be confirmed with the school.', 'لا يُسلَّم الأطفال إلا للبالغين المصرح لهم، ويجب تأكيد أي تغيير مع المدرسة.')], ['settling', t('Settling in', 'التأقلم'), t('Educators support gradual adjustment through familiar routines and parent communication.', 'يدعم المعلمون التأقلم التدريجي من خلال الروتين المألوف والتواصل مع الأهل.')], ['', t('Family partnership', 'الشراكة مع الأسرة'), t('Families receive attendance, activity and learning updates through the proposed Parent Portal.', 'تتلقى الأسر تحديثات الحضور والأنشطة والتعلم عبر بوابة ولي الأمر المقترحة.')]], 'g2')}
</div></section>
${cta(h, t('Visit TeddyNest', 'زُر تيدي نست'), t('Meet the team and explore our learning environment.', 'قابل الفريق واستكشف بيئة التعلم.'), ['programs', t('Explore programs', 'استكشف البرامج')], ['book-tour', t('Book a school tour', 'احجز زيارة')])}`;
  },
};

const programs = {
  slug: 'programs', title: ['Programs', 'البرامج'],
  desc: ['Four developmental stages, from Nursery to KG2.', 'أربع مراحل نمو، من الحضانة إلى المستوى الثاني.'],
  body: (h) => {
    const { t, img, btn } = h;
    return `
<section class="sec sec-tint"><div class="wrap">
  ${heading(t('Early years programs', 'برامج السنوات المبكرة'), t('Explore four developmental stages. Age ranges are indicative; admission depends on the academic year and individual eligibility.', 'استكشف أربع مراحل نمو. الفئات العمرية إرشادية، ويعتمد القبول على العام الدراسي وأهلية كل طفل.'), t('Programs', 'البرامج'), 'h1.quiet')}
</div></section>
<div class="trail">
<nav class="stage-nav" aria-label="${t('Stages', 'المراحل')}" data-stage-nav><ol>${stages.map((s, i) => `<li><a href="#${s.id}"><b>${num(i + 1, t)}</b><span>${t(s.en, s.ar)}</span></a></li>`).join('')}</ol></nav>
<ol class="journey journey-programs" data-journey="elbow" aria-label="${t('Four stages', 'المراحل الأربع')}">
${stages.map((s, i) => `<li class="step program ${i % 2 ? 'flip sec-tint' : ''}" id="${s.id}"><div class="wrap split">
  <div class="program-photo"><span class="node" aria-hidden="true"><b>${num(i + 1, t)}</b></span><div class="ph mask r">${img('photo-' + s.id, t(...s.alt), 1122, 728)}</div></div>
  <div>${heading(t(s.en, s.ar), t(...s.intro), t(...s.age))}
    <h3 class="r">${t('Learning experiences', 'تجارب التعلم')}</h3><p class="r">${t(...s.learn)}</p>
    <h3 class="r">${t('Development focus', 'محور النمو')}</h3><p class="r">${t(...s.focus)}</p>
    <div class="row r">${btn('apply', t(...s.apply)).replace('apply/"', `apply/?stage=${s.id}"`)}</div></div>
</div></li>`).join('')}
</ol></div>
${cta(h, t('Find the right program', 'اختر البرنامج المناسب'), t('Our admissions team can help you choose the appropriate stage.', 'يمكن لفريق القبول مساعدتك في اختيار المرحلة المناسبة.'), ['apply', t('Apply online', 'قدّم الآن')], ['book-tour', t('Book a school tour', 'احجز زيارة')])}`;
  },
};

const life = {
  slug: 'life-at-school', title: ['Life at school', 'الحياة في المدرسة'],
  desc: ['The routines, activities and learning spaces of a TeddyNest day.', 'الروتين والأنشطة ومساحات التعلم في يوم تيدي نست.'],
  body: (h) => {
    const { t, img, btn } = h;
    return `${pageHero(h, { kicker: t('Life at school', 'الحياة في المدرسة'), title: t('A day of learning and discovery', 'يوم من التعلم والاكتشاف'), text: t('Explore the routines, activities and learning spaces that support children throughout their day.', 'استكشف الروتين والأنشطة ومساحات التعلم التي تدعم الأطفال طوال يومهم.'), actions: btn('book-tour', t('Book a school tour', 'احجز زيارة')), photo: 'photo-sensory', alt: t('An educator with children at a sand table', 'معلمة مع أطفال حول طاولة الرمل'), w: 1300, h: 674 })}
${day(h)}${activities(h)}
<section class="sec"><div class="wrap">
  ${heading(t('Spaces for different kinds of learning', 'مساحات لتجارب تعلم متنوعة'), t('Our proposed learning environment provides opportunities for creative, quiet and active experiences.', 'توفر بيئة التعلم المقترحة فرصًا لتجارب إبداعية وهادئة وحركية.'), t('Facilities', 'المرافق'))}
  <div class="grid g3">${[
    ['photo-prek', 1122, 728, t('Classrooms', 'الفصول'), t('Flexible spaces for group activities, construction and independent exploration.', 'مساحات مرنة للأنشطة الجماعية والبناء والاستكشاف المستقل.'), t(...stages[1].alt)],
    ['act-create', 1000, 626, t('Creative spaces', 'مساحات الإبداع'), t('Materials for painting, making and imaginative play.', 'مواد للرسم والتشكيل واللعب التخيلي.'), t('A girl paints a rainbow', 'طفلة ترسم قوس قزح')],
    ['act-move', 1000, 626, t('Active play', 'اللعب الحركي'), t('Supervised movement, group games and coordination activities.', 'حركة وألعاب جماعية وأنشطة تناسق تحت الإشراف.'), t('Children run after a ball', 'أطفال يركضون خلف كرة')],
  ].map(([src, w, hh, a, b, alt], i) => `<article class="story r" style="--i:${i}"><div class="ph">${img(src, alt, w, hh)}</div><h3>${a}</h3><p>${b}</p></article>`).join('')}</div>
</div></section>
<section class="sec sec-tint" id="families"><div class="wrap">${heading(t('Stay informed about your child’s day', 'تابع يوم طفلك'), t('The proposed Parent Portal brings together attendance, weekly schedules, activities, announcements and family requests.', 'تجمع بوابة ولي الأمر المقترحة الحضور والجداول الأسبوعية والأنشطة والإعلانات وطلبات الأسرة.'), t('For families', 'للأسر'))}<div class="row r">${btn('parent-portal', t('Parent portal', 'بوابة ولي الأمر'))}</div></div></section>`;
  },
};

const admissions = {
  slug: 'admissions', title: ['Admissions', 'القبول'],
  desc: ['Eligibility, documents and the four steps of the TeddyNest admissions process.', 'الأهلية والمستندات وخطوات القبول الأربع في تيدي نست.'],
  body: (h) => {
    const { t, btn } = h;
    return `
<section class="sec sec-tint"><div class="wrap">${heading(t('Apply to TeddyNest', 'التقديم إلى تيدي نست'), t('Review eligibility, prepare your documents and learn what to expect during the admissions process.', 'راجع الأهلية وجهّز المستندات وتعرّف على ما تتوقعه خلال خطوات القبول.'), t('Admissions', 'القبول'), 'h1.quiet')}<div class="row r">${btn('apply', t('Apply online', 'قدّم الآن'))}${btn('book-tour', t('Book a school tour', 'احجز زيارة'), 'secondary')}</div></div></section>
<section class="sec"><div class="wrap">${heading(t('Eligibility and documents', 'الأهلية والمستندات'), t('Program placement depends on age at the academic-year cutoff, assessment and available places.', 'يعتمد اختيار البرنامج على العمر عند بداية العام الدراسي والتقييم والأماكن المتاحة.'), t('Requirements', 'المتطلبات'))}
${cards([['', t('Age eligibility', 'الأهلية العمرية'), t('Nursery: under 3 years; Pre-K: 3–4; KG1: 4–5; KG2: 5–6. Confirm the applicable cutoff with admissions.', 'الحضانة: أقل من ٣ سنوات، التمهيدي: ٣–٤، المستوى الأول: ٤–٥، المستوى الثاني: ٥–٦. تأكد من تاريخ الاحتساب مع فريق القبول.')], ['', t('Application documents', 'مستندات التقديم'), t('Child’s birth certificate, guardian contact details and previous nursery or school reports where applicable.', 'شهادة ميلاد الطفل وبيانات تواصل ولي الأمر والتقارير السابقة إن وجدت.')], ['', t('Tuition and enrollment', 'الرسوم والتسجيل'), t('Fees depend on program and academic year. Contact admissions for the current fee schedule and payment options.', 'تعتمد الرسوم على البرنامج والعام الدراسي. تواصل مع فريق القبول لمعرفة الرسوم الحالية وطرق الدفع.')]], 'g3')}</div></section>
${admissionSteps(h)}${faq(h)}
${cta(h, t('Ready to apply?', 'مستعد للتقديم؟'), t('You can start an application online or arrange a visit before applying.', 'يمكنك بدء الطلب عبر الموقع أو ترتيب زيارة قبل التقديم.'), ['apply', t('Apply online', 'قدّم الآن')], ['book-tour', t('Book a school tour', 'احجز زيارة')])}`;
  },
};

const contact = {
  slug: 'visit-contact', title: ['Visit & Contact', 'الزيارة والتواصل'],
  desc: ['Contact the TeddyNest admissions team or plan a visit.', 'تواصل مع فريق القبول في تيدي نست أو رتب زيارة.'],
  body: (h) => {
    const { t } = h;
    return `
<section class="sec sec-tint flush"><div class="wrap">${heading(t('Get in touch', 'تواصل معنا'), t('Contact our admissions team for program information, fees, visits and application support.', 'تواصل مع فريق القبول للاستفسار عن البرامج والرسوم والزيارات والمساعدة في التقديم.'), t('Visit & Contact', 'الزيارة والتواصل'), 'h1.quiet')}</div></section>
${visit(h)}
<section class="sec"><div class="wrap contact-grid">
  <div>${heading(t('Send us a message', 'أرسل لنا رسالة'), t('Choose a topic and tell us how we can help. Please do not include medical records or sensitive information about children.', 'اختر الموضوع وأخبرنا كيف نساعدك. يرجى عدم إرسال سجلات طبية أو معلومات حساسة عن الأطفال.'))}<p class="note r">${t('Sunday – Thursday · 7:30 AM – 4:00 PM', 'الأحد – الخميس · ٧:٣٠ ص – ٤:٠٠ م')}</p><p class="mail r"><a href="mailto:hello@teddynest.example">hello@teddynest.example</a></p></div>
  <form class="card form r" data-form="message" novalidate ${messages(t)}>
    <div data-panel>
    ${field('name', t('Full name', 'الاسم الكامل'), input('name', 'text', t('Enter your name', 'أدخل اسمك'), true, 'autocomplete="name"'))}
    ${field('email', t('Email address', 'البريد الإلكتروني'), input('email', 'email', 'name@example.com', true, 'autocomplete="email"'))}
    ${field('mobile', t('Mobile number', 'رقم الهاتف'), input('mobile', 'tel', '+20', false, 'autocomplete="tel"'), false)}
    ${field('topic', t('Topic', 'الموضوع'), select('topic', t('Choose a topic', 'اختر الموضوع'), [t('Admissions', 'القبول'), t('Fees', 'الرسوم'), t('Programs', 'البرامج'), t('Something else', 'أخرى')]))}
    ${field('message', t('Message', 'الرسالة'), `<textarea id="message" name="message" rows="4" required aria-describedby="message-err" placeholder="${t('How can we help?', 'كيف يمكننا المساعدة؟')}"></textarea>`)}
    <p class="note">${t('Demo only — no message is sent.', 'نسخة تجريبية، لا يتم إرسال أي رسالة.')}</p>
    <button class="btn btn-primary" type="submit">${t('Send message', 'إرسال الرسالة')}</button></div>
    ${done(h, t('Thank you!', 'شكرًا لك!'), t('This is a demo, so your message was not sent.', 'هذه نسخة تجريبية، ولم يتم إرسال رسالتك.'))}
  </form>
</div></section>`;
  },
};

function done({ art }, title, text, extra = '') {
  return `<div class="done" data-done hidden tabindex="-1">${art('mark', 'party')}<div class="confetti" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--n:${i}"></i>`).join('')}</div><h2>${title}</h2><p>${text}</p>${extra}</div>`;
}

const careers = {
  slug: 'careers', title: ['Careers', 'الوظائف'],
  desc: ['Illustrative teaching roles at TeddyNest.', 'وظائف تعليمية توضيحية في تيدي نست.'],
  body: (h) => {
    const { t } = h;
    const role = (title, text, resp, qual, i) => `
<section class="sec sec-tint role"><div class="wrap"><article class="card job r">
  <p class="kicker">${t('Full-time · New Cairo', 'دوام كامل · القاهرة الجديدة')}</p><h2 class="title">${words(title)}</h2><p>${text}</p>
  <div class="grid g2"><div><h3>${t('Responsibilities', 'المسؤوليات')}</h3><ul>${resp.map((x) => `<li>${x}</li>`).join('')}</ul></div>
  <div><h3>${t('Qualifications', 'المؤهلات')}</h3><ul>${qual.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>
  <p class="note">${t('Email your CV to careers@teddynest.example with the job title in the subject line.', 'أرسل سيرتك الذاتية إلى careers@teddynest.example مع كتابة المسمى الوظيفي في عنوان الرسالة.')}</p>
  <div class="row">${h.btn(`mailto:careers@teddynest.example?subject=${encodeURIComponent(title)}`, t('Apply via email', 'التقديم عبر البريد'))}</div>
</article></div></section>`;
    return `${pageHero(h, { kicker: t('Careers', 'الوظائف'), title: t('Work with us', 'اعمل معنا'), text: t('We value educators and support staff who are committed to children’s wellbeing, purposeful learning and respectful collaboration.', 'نقدّر المعلمين وفريق الدعم الملتزمين برفاه الأطفال والتعلم الهادف والتعاون القائم على الاحترام.'), photo: 'photo-kg1', alt: t(...stages[2].alt) })}
<section class="sec"><div class="wrap">${heading(t('Open positions', 'الوظائف المتاحة'), t('Illustrative opportunities for this portfolio concept. These are not real vacancies.', 'فرص توضيحية ضمن هذا المشروع الافتراضي، وليست شواغر فعلية.'), t('Careers', 'الوظائف'))}</div></section>
${role(t('Early Years Teacher', 'معلم سنوات مبكرة'), t('Plan and deliver age-appropriate bilingual learning experiences.', 'تخطيط وتقديم تجارب تعلم ثنائية اللغة تناسب أعمار الأطفال.'), [t('Plan play-based activities and observe development.', 'تخطيط أنشطة قائمة على اللعب ومتابعة النمو.'), t('Maintain a supportive classroom routine.', 'الحفاظ على روتين داعم داخل الفصل.'), t('Communicate with families and collaborate with colleagues.', 'التواصل مع الأسر والتعاون مع الزملاء.')], [t('Relevant early childhood education qualification or experience.', 'مؤهل أو خبرة في تعليم الطفولة المبكرة.'), t('Strong communication skills in Arabic and English.', 'مهارات تواصل قوية بالعربية والإنجليزية.'), t('Commitment to safeguarding and inclusive practice.', 'الالتزام بحماية الأطفال والممارسات الشاملة.')])}
${role(t('Teaching Assistant', 'مساعد معلم'), t('Support educators with classroom activities and daily care.', 'دعم المعلمين في أنشطة الفصل والرعاية اليومية.'), [t('Prepare learning materials and support routines.', 'تجهيز مواد التعلم ودعم الروتين.'), t('Assist with supervised activities and transitions.', 'المساعدة في الأنشطة والانتقالات تحت الإشراف.'), t('Follow safety and reporting procedures.', 'اتباع إجراءات السلامة والإبلاغ.')], [t('Experience working with young children is preferred.', 'يفضل وجود خبرة في العمل مع الأطفال.'), t('Patient, reliable and collaborative approach.', 'الصبر والموثوقية وروح التعاون.')])}`;
  },
};

const portal = {
  slug: 'parent-portal', title: ['Parent portal', 'بوابة ولي الأمر'],
  desc: ['Sign in to view your child’s attendance, activities and school updates.', 'سجّل الدخول لمتابعة حضور طفلك وأنشطته وتحديثات المدرسة.'],
  body: (h) => {
    const { t, img } = h;
    return `
<section class="sec sec-tint"><div class="wrap login">
  <div>${heading(t('Access your parent account', 'الدخول إلى حساب ولي الأمر'), t('View your child’s attendance, activities and school updates after your account has been activated.', 'تابع حضور طفلك وأنشطته وتحديثات المدرسة بعد تفعيل حسابك.'), t('Parent portal', 'بوابة ولي الأمر'), 'h1')}<div class="ph mask r">${img('photo-nursery', t(...stages[0].alt), 1122, 728, 'loading="eager"')}</div></div>
  <form class="card form r" data-form="login" novalidate ${messages(t)}>
    <div data-panel><h2>${t('Sign in', 'تسجيل الدخول')}</h2><p>${t('Use the account details provided by the admissions team.', 'استخدم بيانات الحساب التي أرسلها لك فريق القبول.')}</p>
    ${field('email', t('Email address', 'البريد الإلكتروني'), input('email', 'email', 'name@example.com', true, 'autocomplete="off"'))}
    ${field('password', t('Password', 'كلمة المرور'), input('password', 'password', t('Enter your password', 'أدخل كلمة المرور'), true, 'autocomplete="off"'))}
    <button class="btn btn-primary" type="submit">${t('Sign in', 'دخول')}</button>
    <p class="forgot"><a href="${h.url('visit-contact')}">${t('Forgot your password?', 'نسيت كلمة المرور؟')}</a></p>
    <p class="note">${t('Demo only — do not enter real credentials. Account recovery and authentication are not connected.', 'نسخة تجريبية، لا تدخل بيانات حقيقية. تسجيل الدخول واستعادة الحساب غير متصلين.')}</p></div>
    ${done(h, t('Hello there!', 'أهلًا بك!'), t('This is a demo, so there is no account behind this page yet.', 'هذه نسخة تجريبية، ولا يوجد حساب خلف هذه الصفحة بعد.'))}
  </form>
</div></section>`;
  },
};

const apply = {
  slug: 'apply', nav: 'admissions', title: ['Apply online', 'قدّم الآن'],
  desc: ['Start your child’s TeddyNest application in three connected steps.', 'ابدأ طلب طفلك في تيدي نست في ثلاث خطوات متصلة.'],
  body: (h) => {
    const { t } = h;
    const steps = [t('Child Info', 'بيانات الطفل'), t('Guardian Info', 'بيانات ولي الأمر'), t('Review', 'المراجعة')];
    const top = (n, title, text) => `<div class="panel-top"><p class="kicker">${t(`Step ${n} of 3`, `الخطوة ${num(n, t)} من ٣`)}</p><h2 tabindex="-1">${title}</h2><p>${text}</p></div>`;
    const review = (n, title, items) => `<section class="review"><div class="review-top"><h3>${title}</h3><button type="button" class="btn btn-secondary" data-go="${n}">${t('Edit', 'تعديل')}</button></div><dl>${items.map(([k, l]) => `<div><dt>${l}</dt><dd data-out="${k}">–</dd></div>`).join('')}</dl></section>`;
    const g = (n) => [
      `<div class="two">${field('gname' + n, t('Guardian full name', 'الاسم الكامل لولي الأمر'), input('gname' + n, 'text', t('Name', 'الاسم'), true, n ? '' : 'autocomplete="name"'))}
      ${field('relation' + n, t('Relationship to child', 'صلة القرابة بالطفل'), select('relation' + n, t('Choose relationship', 'اختر صلة القرابة'), [t('Mother', 'الأم'), t('Father', 'الأب'), t('Other guardian', 'ولي أمر آخر')]))}</div>`,
      `<div class="two">${field('email' + n, t('Email address', 'البريد الإلكتروني'), input('email' + n, 'email', 'name@example.com', true, n ? '' : 'autocomplete="email"'))}
      ${field('mobile' + n, t('Mobile number', 'رقم الهاتف'), input('mobile' + n, 'tel', '+20', true, n ? '' : 'autocomplete="tel"'))}</div>`].join('');
    return `
<section class="sec sec-tint form-page"><div class="wrap">
  ${formHead(t, t('Admissions / Apply online', 'القبول / التقديم'), t('Begin your child’s journey', 'ابدأ رحلة طفلك'), t('You can save your progress and return later.', 'يمكنك حفظ تقدمك والعودة لاحقًا.'))}
  <form class="card form wizard" data-form="apply" novalidate ${messages(t)}>
    <ol class="stepper" aria-label="${t('Progress', 'التقدم')}">${steps.map((s, i) => `<li class="${i ? '' : 'now'}"><span class="dot"><b>${t('0' + (i + 1), '٠' + num(i + 1, t))}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9"/></svg></span><span class="lbl">${s}</span></li>`).join('')}</ol>
    <div class="panel" data-step>
      ${top(1, t('Child Information', 'بيانات الطفل'), t('We’ll help you select the appropriate stage for your child.', 'سنساعدك على اختيار المرحلة المناسبة لطفلك.'))}
      <div class="two">${field('first', t('First name', 'الاسم الأول'), input('first', 'text', t('First name', 'الاسم الأول')))}${field('family', t('Family name', 'اسم العائلة'), input('family', 'text', t('Family name', 'اسم العائلة')))}</div>
      <p class="hint wide">${t('Eligibility depends on school-year and program policy. A stage suggestion is not an admission decision.', 'تعتمد الأهلية على العام الدراسي وسياسة البرنامج. اقتراح المرحلة ليس قرار قبول.')}</p>
      <div class="two">${field('dob', t('Child’s date of birth', 'تاريخ ميلاد الطفل'), input('dob', 'date', '', true, 'data-past'))}${field('birthcert', t('Birth certificate', 'شهادة الميلاد'), `<span class="file"><input type="file" id="birthcert" accept=".pdf,.jpg,.jpeg" aria-describedby="birthcert-err"><span data-empty="${t('Upload PDF / JPG', 'ارفع ملف PDF أو JPG')}">${t('Upload PDF / JPG', 'ارفع ملف PDF أو JPG')}</span></span>`, false)}</div>
      ${chips('program', t('Program', 'البرنامج'), stageOpts(t))}<p class="hint wide">${t('Program is selected automatically based on your child’s birth date, you can change it.', 'يُحدد البرنامج تلقائيًا حسب تاريخ الميلاد، ويمكنك تغييره.')}</p>
      <div class="inset">${chips('prev', t('Has your child attended another nursery or school?', 'هل التحق طفلك بحضانة أو مدرسة أخرى؟'), [['yes', t('Yes', 'نعم')], ['no', t('No', 'لا')]], 1)}
        <div class="fold" data-fold="prev"><div><div class="two">${field('prevname', t('Previous nursery / school', 'الحضانة أو المدرسة السابقة'), input('prevname', 'text', t('Optional for Nursery', 'اختياري للحضانة'), false), false)}${chips('prevstage', t('Current stage', 'المرحلة الحالية'), stageOpts(t))}</div>
        ${field('report', t('Previous nursery report', 'تقرير الحضانة السابقة'), `<span class="file"><input type="file" id="report" accept=".pdf,.jpg,.jpeg" aria-describedby="report-err"><span data-empty="${t('If applicable', 'إن وجد')}">${t('If applicable', 'إن وجد')}</span></span>`, false)}</div></div></div>
      ${check('agree', t(`I have read the <a href="${h.url('privacy')}">privacy notice</a> and confirm the information is accurate.`, `قرأت <a href="${h.url('privacy')}">إشعار الخصوصية</a> وأؤكد صحة المعلومات.`))}
      <p class="hint wide">${t('Submitting your application does not guarantee acceptance or a school place.', 'تقديم الطلب لا يضمن القبول أو توفر مكان.')}</p>
      <div class="actions"><button type="button" class="btn btn-primary" data-next>${t('Continue', 'متابعة')}</button></div>
    </div>
    <div class="panel" data-step hidden>
      ${top(2, t('Guardian Information', 'بيانات ولي الأمر'), t('Tell us who we should contact about this application.', 'أخبرنا بمن نتواصل معه بخصوص هذا الطلب.'))}
      ${g('')}
      <div class="second" data-second hidden>${g('2')}</div>
      <button type="button" class="add" data-add data-less="${t('− Remove second guardian', '− إزالة ولي الأمر الثاني')}">${t('+ Add another guardian (optional)', '+ إضافة ولي أمر آخر (اختياري)')}</button>
      <p class="hint wide">${t('You’ll verify access before viewing private child records.', 'ستؤكد هويتك قبل الاطلاع على سجلات الطفل الخاصة.')}</p>
      <div class="actions"><button type="button" class="btn btn-secondary" data-back>${t('Back', 'رجوع')}</button><button type="button" class="btn btn-primary" data-next>${t('Continue', 'متابعة')}</button></div>
    </div>
    <div class="panel" data-step hidden>
      ${top(3, t('Review Application', 'مراجعة الطلب'), t('Check the details below, then submit your application.', 'راجع البيانات التالية ثم أرسل طلبك.'))}
      ${review(0, t('Child Information', 'بيانات الطفل'), [['child', t('Child’s name', 'اسم الطفل')], ['dob', t('Date of birth', 'تاريخ الميلاد')], ['program', t('Program', 'البرنامج')], ['prev', t('Previous nursery / school', 'الحضانة أو المدرسة السابقة')]])}
      ${review(1, t('Guardian Information', 'بيانات ولي الأمر'), [['gname', t('Guardian full name', 'الاسم الكامل لولي الأمر')], ['relation', t('Relationship to child', 'صلة القرابة بالطفل')], ['email', t('Email address', 'البريد الإلكتروني')], ['mobile', t('Mobile number', 'رقم الهاتف')], ['guardian2', t('Second guardian', 'ولي الأمر الثاني')]])}
      <p class="hint wide">${t('You’ll verify access before viewing private child records.', 'ستؤكد هويتك قبل الاطلاع على سجلات الطفل الخاصة.')}</p>
      <div class="actions"><button type="button" class="btn btn-secondary" data-back>${t('Back', 'رجوع')}</button><button type="submit" class="btn btn-primary">${t('Submit application', 'إرسال الطلب')}</button></div>
    </div>
    ${done(h, t('Thank you for applying!', 'شكرًا لتقديمك!'), t('Your application has been submitted for review.', 'تم إرسال طلبك للمراجعة.'), `<p class="ref">${t('Reference:', 'رقم الطلب:')} <bdi>APP-DEMO-1042</bdi></p>
      <div class="next"><h3>${t('What happens next?', 'ما الخطوة التالية؟')}</h3><ol><li>${t('Our admissions team reviews your information.', 'يراجع فريق القبول بياناتك.')}</li><li>${t('We may request missing documents or schedule an assessment.', 'قد نطلب مستندات ناقصة أو نحدد موعدًا للتقييم.')}</li><li>${t('You can track the status using your verified contact details.', 'يمكنك متابعة الحالة باستخدام بيانات التواصل المؤكدة.')}</li></ol></div>
      <p class="note">${t('Demo only. Nothing was sent.', 'نسخة تجريبية. لم يتم إرسال أي بيانات.')}</p>`)}
  </form>
</div></section>`;
  },
};

const tour = {
  slug: 'book-tour', nav: 'visit-contact', title: ['Book a school tour', 'احجز زيارة'],
  desc: ['Request a visit to TeddyNest and explore the learning spaces.', 'اطلب زيارة إلى تيدي نست واستكشف مساحات التعلم.'],
  body: (h) => {
    const { t } = h;
    return `
<section class="sec sec-tint form-page"><div class="wrap">
  ${formHead(t, t('Admissions / Visit us', 'القبول / زيارتنا'), t('Come see their world', 'تعال وشاهد عالمهم'), t('Explore the learning spaces and ask our team your questions.', 'استكشف مساحات التعلم واطرح أسئلتك على فريقنا.'))}
  <form class="card form r" data-form="tour" novalidate ${messages(t)}><div data-panel>
    <div class="two">${field('name', t('Parent / guardian name', 'اسم ولي الأمر'), input('name', 'text', t('Your full name', 'اسمك الكامل'), true, 'autocomplete="name"'))}${chips('stage', t('Interested stage', 'المرحلة المطلوبة'), stageOpts(t))}</div>
    <p class="hint wide">${t('Eligibility depends on school-year and program policy. A stage suggestion is not an admission decision.', 'تعتمد الأهلية على العام الدراسي وسياسة البرنامج. اقتراح المرحلة ليس قرار قبول.')}</p>
    <div class="two">${field('email', t('Email address', 'البريد الإلكتروني'), input('email', 'email', 'name@example.com', true, 'autocomplete="email"'))}${field('mobile', t('Mobile number', 'رقم الهاتف'), input('mobile', 'tel', '+20', true, 'autocomplete="tel"'))}</div>
    <div class="two">${field('date', t('Preferred date', 'التاريخ المفضل'), input('date', 'date', '', true, 'data-future'))}${field('time', t('Preferred time', 'الوقت المفضل'), select('time', t('Choose a time', 'اختر الوقت'), [t('9:00 AM', '٩:٠٠ ص'), t('10:00 AM', '١٠:٠٠ ص'), t('11:00 AM', '١١:٠٠ ص'), t('12:00 PM', '١٢:٠٠ م')]))}</div>
    <div class="form-end"><div>${check('agree', t('I agree to be contacted about this visit.', 'أوافق على التواصل معي بخصوص هذه الزيارة.'))}<p class="hint">${t('This requests a tour slot. We will confirm the appointment before your visit.', 'هذا طلب موعد زيارة، وسنؤكد الموعد قبل زيارتك.')}</p></div><button class="btn btn-primary" type="submit">${t('Request a school tour', 'اطلب زيارة')}</button></div></div>
    ${done(h, t('See you soon!', 'نراك قريبًا!'), t('Your tour request is ready. This is a demo, so nothing was sent.', 'طلب زيارتك جاهز. هذه نسخة تجريبية، ولم يتم إرسال أي بيانات.'))}
  </form>
</div></section>`;
  },
};

const privacy = {
  slug: 'privacy', title: ['Demo privacy notice', 'خصوصية النسخة التجريبية'],
  desc: ['How this demo website handles what you type.', 'كيف يتعامل هذا الموقع التجريبي مع ما تكتبه.'],
  body: ({ t }) => `
<section class="sec sec-tint"><div class="wrap narrow">${heading(t('Demo privacy notice', 'خصوصية النسخة التجريبية'), '', '', 'h1.quiet')}
<p class="r">${t('TeddyNest is a fictional portfolio concept. Do not enter real personal data, passwords or child records. The forms only simulate a submission and send nothing to a server.', 'تيدي نست مشروع افتراضي للعرض. لا تدخل بيانات شخصية أو كلمات مرور أو سجلات أطفال حقيقية. تحاكي النماذج الإرسال فقط ولا ترسل أي بيانات إلى خادم.')}</p>
<p class="r">${t('To let you return to an unfinished application, the application form keeps a draft in your own browser. It is deleted when you submit, and uploaded files are never kept.', 'حتى تتمكن من العودة إلى طلب غير مكتمل، يحتفظ نموذج التقديم بمسودة داخل متصفحك فقط. تُحذف عند الإرسال، ولا يتم الاحتفاظ بالملفات أبدًا.')}</p>
<p class="r">${t('The hosting provider may keep ordinary access logs.', 'قد تحتفظ جهة الاستضافة بسجلات الوصول المعتادة.')}</p></div></section>`,
};

export const pages = [home, school, programs, life, admissions, contact, careers, portal, apply, tour, privacy];
