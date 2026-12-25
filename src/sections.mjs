// Sections that appear on more than one page.
import { words } from './layout.mjs';

export const stages = [
  { id: 'nursery', en: 'Nursery', ar: 'الحضانة', age: ['Under 3 years', 'أقل من ٣ سنوات'], tag: ['Find comfort & connection', 'أمان وشعور بالانتماء'], text: ['Gentle routines, sensory play and belonging.', 'روتين مرن ولعب حسي وشعور بالانتماء.'],
    alt: ['An educator and a toddler play with soft wool balls', 'معلمة وطفلة تلعبان بكرات صوف ناعمة'],
    intro: ['A supportive setting for early relationships, sensory exploration and daily care.', 'بيئة داعمة للعلاقات الأولى والاستكشاف الحسي والرعاية اليومية.'],
    learn: ['Sensory play, songs, simple movement and familiar routines.', 'اللعب الحسي والأغاني والحركة البسيطة والروتين المألوف.'],
    focus: ['Children build confidence in familiar adults, communicate needs and explore their surroundings.', 'يكتسب الأطفال الثقة في البالغين المألوفين، ويعبّرون عن احتياجاتهم، ويستكشفون ما حولهم.'],
    apply: ['Apply for Nursery', 'قدّم للحضانة'] },
  { id: 'prek', en: 'Pre-K', ar: 'تمهيدي', age: ['3–4 years', '٣–٤ سنوات'], tag: ['Play, wonder & discover', 'لعب ودهشة واكتشاف'], text: ['Curiosity, movement and growing independence.', 'الفضول والحركة والاستقلال التدريجي.'],
    alt: ['A boy builds a tower from colourful blocks', 'طفل يبني برجًا من المكعبات الملونة'],
    intro: ['Play-based experiences support language, curiosity and growing independence.', 'تجارب قائمة على اللعب تدعم اللغة والفضول والاستقلال التدريجي.'],
    learn: ['Pretend play, sorting, building, art and outdoor movement.', 'اللعب التخيلي والتصنيف والبناء والفن والحركة في الهواء الطلق.'],
    focus: ['Children practice sharing, following simple routines and expressing their ideas.', 'يتدرب الأطفال على المشاركة واتباع الروتين البسيط والتعبير عن أفكارهم.'],
    apply: ['Apply for Pre-K', 'قدّم للتمهيدي'] },
  { id: 'kg1', en: 'KG1', ar: 'المستوى الأول', age: ['4–5 years', '٤–٥ سنوات'], tag: ['Express & explore', 'تعبير واستكشاف'], text: ['Language, friendship and creative thinking.', 'اللغة والصداقة والتفكير الإبداعي.'],
    alt: ['Two children arrange wooden shapes together', 'طفلان يرتبان أشكالًا خشبية معًا'],
    intro: ['Structured play introduces early literacy, numeracy and collaborative learning in Arabic and English.', 'لعب منظم يقدّم مبادئ القراءة والحساب والتعلم التعاوني بالعربية والإنجليزية.'],
    learn: ['Storytelling, mark-making, counting, nature exploration and group projects.', 'سرد القصص والرسم والعد واستكشاف الطبيعة والمشروعات الجماعية.'],
    focus: ['Children develop communication, early reasoning and confidence working with others.', 'يطوّر الأطفال التواصل والتفكير المبكر والثقة في العمل مع الآخرين.'],
    apply: ['Apply for KG1', 'قدّم للمستوى الأول'] },
  { id: 'kg2', en: 'KG2', ar: 'المستوى الثاني', age: ['5–6 years', '٥–٦ سنوات'], tag: ['Confident next steps', 'خطوات واثقة للأمام'], text: ['Collaboration, exploration and school readiness.', 'التعاون والاستكشاف والاستعداد للمدرسة.'],
    alt: ['Two children match picture cards on a table', 'طفلان يطابقان بطاقات مصورة على الطاولة'],
    intro: ['A balanced approach to school readiness through exploration and purposeful learning.', 'نهج متوازن للاستعداد للمدرسة من خلال الاستكشاف والتعلم الهادف.'],
    learn: ['Early reading and writing, number games, problem-solving and collaborative activities.', 'القراءة والكتابة المبكرة وألعاب الأرقام وحل المشكلات والأنشطة التعاونية.'],
    focus: ['Children practice independent routines, sustained attention and foundational academic skills.', 'يتدرب الأطفال على الاستقلال والتركيز والمهارات الدراسية الأساسية.'],
    apply: ['Apply for KG2', 'قدّم للمستوى الثاني'] },
];

export const num = (n, t) => t(String(n), '٠١٢٣٤٥٦٧٨٩'[n]);
const arrow = '<span class="arrow" aria-hidden="true"></span>';

export const heading = (title, lead = '', kicker = '', tag = 'h2') =>
  `<div class="head">${kicker ? `<p class="kicker r">${kicker}</p>` : ''}<${tag.split('.')[0]} class="title ${tag.includes('.') ? 'quiet' : ''} r">${words(title)}</${tag.split('.')[0]}>${lead ? `<p class="lead r">${lead}</p>` : ''}</div>`;

/** Connected steps. site.js draws the path through each .node and walks the bear along it. */
const journey = (kind, label, items) =>
  `<ol class="journey journey-${kind}" data-journey aria-label="${label}">${items.join('')}</ol>`;

export const stageJourney = ({ t, img, url, art }) => `
<section class="sec sec-tint stages">
  <div class="blob" aria-hidden="true">${art('blob')}</div>
  <div class="wrap">
    ${heading(t('Every stage has its own magic', 'لكل مرحلة عالمها الخاص'), t('Explore the experiences designed around each developmental step.', 'استكشف تجارب مصممة لكل مرحلة نمو.'))}
    ${journey('stages', t('Four stages', 'المراحل الأربع'), stages.map((s, i) => `
    <li class="step" style="--i:${i}"><span class="node" aria-hidden="true"><b>${num(i + 1, t)}</b></span>
      <a class="card stage" href="${url('programs#' + s.id)}">
        <span class="ph">${img('stage-' + s.id, t(...s.alt), 800, 444)}</span>
        <span class="stage-top"><strong>${t(s.en, s.ar)}</strong><em>${t(...s.age)}</em></span>
        <span class="stage-tag">${t(...s.tag)}</span>
        <span class="stage-text">${t(...s.text)}</span>
        <span class="more">${t('Explore this stage', 'اكتشف المرحلة')} ${arrow}</span>
      </a></li>`))}
  </div>
</section>`;

export const activities = ({ t, img, art }) => `
<section class="sec activities" id="activities">
  <div class="wrap">
    ${heading(t('Learning through doing!', 'التعلم بالممارسة!'), t('Every activity is designed to help children explore, express themselves, build confidence, and connect with the world around them.', 'كل نشاط مصمم ليساعد الأطفال على الاستكشاف والتعبير وبناء الثقة والتواصل مع العالم من حولهم.'))}
    <div class="grid g3">
      ${[
        ['act-create', 1000, 626, t('Create & imagine', 'الإبداع والتخيل'), t('Painting, making and open-ended play give children space to express ideas and grow their imagination.', 'الرسم والتشكيل واللعب الحر تمنح الأطفال مساحة للتعبير عن أفكارهم وتنمية خيالهم.'), t('A girl paints a rainbow', 'طفلة ترسم قوس قزح')],
        ['act-explore', 1000, 500, t('Explore & discover', 'الاستكشاف والاكتشاف'), t('Hands-on sensory play, nature and simple experiments encourage curiosity and problem-solving.', 'اللعب الحسي والطبيعة والتجارب البسيطة تشجع الفضول وحل المشكلات.'), t('A boy shapes colourful dough', 'طفل يشكّل العجين الملون')],
        ['act-move', 1000, 626, t('Move & grow together', 'الحركة والنمو معًا'), t('Movement, outdoor play and group activities build coordination, confidence and friendships.', 'الحركة واللعب في الهواء الطلق والأنشطة الجماعية تبني التناسق والثقة والصداقات.'), t('Children run after a ball', 'أطفال يركضون خلف كرة')],
      ].map(([src, w, h, title, text, alt], i) => `<article class="story r" style="--i:${i}"><div class="ph">${img(src, alt, w, h)}</div><h3>${title}</h3><p>${text}</p></article>`).join('')}
    </div>
    <div class="reader r">${art('boy')}</div>
  </div>
</section>`;

export const trust = ({ t, art, url }) => `
<section class="sec sec-tint">
  <div class="wrap">
    ${heading(t('Feel confident about the care behind every day', 'اطمئن إلى الرعاية في كل يوم'), t('Before you apply, find out how the school approaches the things that matter most.', 'قبل التقديم، تعرّف على طريقة تعامل المدرسة مع أهم الأمور.'))}
    <div class="grid g4">
      ${[
        ['educator', t('Meet our educators', 'تعرّف على المعلمين'), t('Understand the team and the classroom environment.', 'تعرّف على الفريق وبيئة الفصل.'), t('Discover our team', 'اكتشف فريقنا'), 'our-school#approach'],
        ['safety', t('Safety & authorized pickup', 'السلامة والاستلام المصرّح به'), t('Explore health, collection and emergency procedures.', 'اطلع على إجراءات الصحة والاستلام والطوارئ.'), t('Read school policies', 'اقرأ سياسات المدرسة'), 'our-school#policies'],
        ['updates', t('Know how their day went', 'اعرف كيف كان يومهم'), t('Learn how families receive appropriate updates.', 'تعرّف على طريقة وصول التحديثات إلى الأسر.'), t('Explore parent communication', 'استكشف التواصل مع الأسر'), 'life-at-school#families'],
        ['settling', t('A thoughtful first transition', 'بداية هادئة ومدروسة'), t('Discover how children are supported as they settle in.', 'اكتشف كيف ندعم الأطفال أثناء فترة التأقلم.'), t('Learn about settling in', 'اقرأ عن فترة التأقلم'), 'our-school#settling'],
      ].map(([a, title, text, more, to], i) => `<a class="card trust r" style="--i:${i}" href="${url(to)}"><span class="ico">${art(a)}</span><h3>${title}</h3><p>${text}</p><span class="more">${more} ${arrow}</span></a>`).join('')}
    </div>
  </div>
</section>`;

export const day = ({ t, img }) => `
<section class="sec" id="day">
  <div class="wrap">
    ${heading(t('Picture a day full of little discoveries', 'تخيّل يومًا مليئًا بالاكتشافات الصغيرة'), t('From a warm welcome to play, stories, creativity and connection.', 'من الاستقبال الدافئ إلى اللعب والقصص والإبداع والتواصل.'), t('Daily life', 'الحياة اليومية'))}
    ${journey('day', t('A day at school', 'يوم في المدرسة'), [
      [t('7:30–8:30 AM', '٧:٣٠–٨:٣٠ ص'), t('A gentle welcome', 'استقبال هادئ'), t('Understand the team and the classroom environment.', 'تحية وتأقلم وتعرّف على الفريق وبيئة الفصل.'), t('An educator greets a girl at the door', 'معلمة تستقبل طفلة عند الباب')],
      [t('8:30–10:00 AM', '٨:٣٠–١٠:٠٠ ص'), t('Make and imagine', 'الإبداع والتخيل'), t('Creative activities, playful learning and little discoveries.', 'أنشطة إبداعية وتعلم باللعب واكتشافات صغيرة.'), t('A girl paints a flower', 'طفلة ترسم زهرة')],
      [t('10:00–10:30 AM', '١٠:٠٠–١٠:٣٠ ص'), t('Snack time', 'وجبة خفيفة'), t('Time to recharge with a nutritious morning snack.', 'وقت لتجديد النشاط بوجبة صباحية مغذية.'), t('A boy eats a snack', 'طفل يتناول وجبة خفيفة')],
      [t('10:30–11:30 AM', '١٠:٣٠–١١:٣٠ ص'), t('Move and connect', 'الحركة والتواصل'), t('Outdoor adventures, active play and fun with friends.', 'مغامرات في الهواء الطلق ولعب حركي ومرح مع الأصدقاء.'), t('Children play with a ball', 'أطفال يلعبون بالكرة')],
      [t('11:30 AM–12:15 PM', '١١:٣٠ ص–١٢:١٥ م'), t('Lunch time', 'وقت الغداء'), t('A relaxed mealtime that encourages healthy habits and independence.', 'وجبة هادئة تشجع العادات الصحية والاستقلال.'), t('A boy eats his lunch', 'طفل يتناول غداءه')],
      [t('12:15–1:30 PM', '١٢:١٥–١:٣٠ م'), t('Stories & reflection', 'القصص والهدوء'), t('Storytime, quiet activities and getting ready to head home.', 'وقت القصة وأنشطة هادئة والاستعداد للعودة إلى المنزل.'), t('An educator reads a story to children', 'معلمة تقرأ قصة للأطفال')],
    ].map(([time, title, text, alt], i) => `<li class="step" style="--i:${i}"><span class="node" aria-hidden="true"></span><div class="moment"><div class="ph">${img('day-' + (i + 1), alt, 560, 588)}<span class="time">${time}</span></div><h3>${title}</h3><p>${text}</p></div></li>`))}
    <p class="note r">${t('Illustrative day structure, not a published timetable.', 'جدول يومي توضيحي وليس جدولًا معتمدًا.')}</p>
  </div>
</section>`;

export const admissionSteps = ({ t, art, btn }) => `
<section class="sec sec-tint" id="process">
  <div class="wrap">
    ${heading(t('Start your child’s journey at TeddyNest', 'ابدأ رحلة طفلك في تيدي نست'), t('Visit first if you are exploring, or apply when you feel ready.', 'ابدأ بزيارة إن كنت تستكشف، أو قدّم عندما تكون مستعدًا.'))}
    <div class="grid g2">
      <div class="card choice r"><div><h3>${t('Book a school tour', 'احجز زيارة للمدرسة')}</h3><p>${t('See the environment and ask the questions that matter.', 'شاهد البيئة واطرح الأسئلة التي تهمك.')}</p>${btn('book-tour', t('Choose a tour time', 'اختر موعد الزيارة'))}</div><span class="ico">${art('calendar')}</span></div>
      <div class="card choice r" style="--i:1"><div><h3>${t('Start your application', 'ابدأ طلب التقديم')}</h3><p>${t('Share your child’s details and follow the next steps.', 'شارك بيانات طفلك واتبع الخطوات التالية.')}</p>${btn('apply', t('Apply online', 'قدّم الآن'))}</div><span class="ico">${art('application')}</span></div>
    </div>
    <div class="process">
    ${heading(t('Our admissions process', 'خطوات القبول'), t('Four connected steps, from your first form to the first day.', 'أربع خطوات متصلة، من أول نموذج إلى أول يوم.'))}
    ${journey('admission', t('Admissions process', 'خطوات القبول'), [
      ['application', t('Submit your application', 'تقديم الطلب'), t('Provide your child’s information, select a program and submit the required documents.', 'قدّم بيانات طفلك واختر البرنامج وأرفق المستندات المطلوبة.')],
      ['family', t('Schedule & attend an interview', 'تحديد موعد المقابلة وحضورها'), t('Meet our admissions team and attend an age-appropriate assessment.', 'قابل فريق القبول واحضر تقييمًا مناسبًا لعمر طفلك.')],
      ['decision', t('Receive an admission decision', 'استلام قرار القبول'), t('Our team will review your application and notify you of the outcome and next steps.', 'يراجع فريقنا طلبك ويبلغك بالنتيجة والخطوات التالية.')],
      ['enroll', t('Complete enrollment', 'استكمال التسجيل'), t('Confirm your child’s place, complete the registration requirements and activate your Parent Portal account.', 'أكّد مكان طفلك واستكمل متطلبات التسجيل وفعّل حساب بوابة ولي الأمر.')],
    ].map(([a, title, text], i) => `<li class="step" style="--i:${i}"><span class="node" aria-hidden="true"><b>${num(i + 1, t)}</b></span><div class="card proc"><span class="ico">${art(a)}</span><h3>${title}</h3><p>${text}</p></div></li>`))}
    </div>
  </div>
</section>`;

export const faq = ({ t, art }) => `
<section class="sec" id="faq">
  <div class="wrap">
    <div class="faq-top">${heading(t('Questions worth asking before applying', 'أسئلة مهمة قبل التقديم'), t('Clear information helps families make informed decisions.', 'المعلومات الواضحة تساعد الأسر على اتخاذ القرار.'))}<div class="bubble r" aria-hidden="true">${art('bubble')}<i></i><i></i><i></i></div></div>
    <div class="faq">
      ${[
        [t('Which stage is right for my child?', 'ما المرحلة المناسبة لطفلي؟'), t('Our early years programs are designed around your child’s age and developmental needs. Nursery focuses on care and sensory discovery, Pre-K encourages independence through play, while KG1 and KG2 build language, creativity and school readiness. Our admissions team will help you identify the most suitable stage based on your child’s age and the academic year.', 'صُممت برامجنا وفق عمر طفلك واحتياجات نموه. تركز الحضانة على الرعاية والاكتشاف الحسي، ويشجع التمهيدي الاستقلال من خلال اللعب، بينما ينمّي المستويان الأول والثاني اللغة والإبداع والاستعداد للمدرسة. سيساعدك فريق القبول على تحديد المرحلة الأنسب حسب العمر والعام الدراسي.')],
        [t('What are the school hours and fees?', 'ما مواعيد المدرسة والرسوم؟'), t('We are open Sunday to Thursday, from 7:30 AM to 4:00 PM, with daily routines adapted to each age group. Tuition fees vary depending on the program and academic year. Please contact our admissions team for the latest fee structure, payment options and enrollment details.', 'نعمل من الأحد إلى الخميس، من ٧:٣٠ صباحًا إلى ٤:٠٠ مساءً، بروتين يومي يناسب كل فئة عمرية. تختلف الرسوم حسب البرنامج والعام الدراسي. تواصل مع فريق القبول لمعرفة أحدث الرسوم وطرق الدفع وتفاصيل التسجيل.')],
        [t('How do health, illness and pickup procedures work?', 'كيف يتم التعامل مع الصحة والمرض والاستلام؟'), t('Your child’s wellbeing comes first. If your child feels unwell during the school day, our team will contact you and arrange an early pickup when necessary. Children should stay home when they are ill, and collection is limited to authorized individuals. Families can also report absences and request early pickup through the Parent Portal.', 'سلامة طفلك أولًا. إذا شعر طفلك بالتعب خلال اليوم، يتواصل فريقنا معك ويرتب استلامًا مبكرًا عند الحاجة. ينبغي أن يبقى الطفل في المنزل عند المرض، ولا يتم الاستلام إلا بواسطة الأشخاص المصرح لهم. ويمكن للأسر الإبلاغ عن الغياب وطلب الاستلام المبكر من بوابة ولي الأمر.')],
        [t('Can I visit before submitting an application?', 'هل يمكنني الزيارة قبل التقديم؟'), t('Absolutely! We encourage families to visit TeddyNest before making a decision. During your school tour, you can explore our learning spaces, meet our team, discover our educational approach and ask any questions. Simply book a school tour through our website — no application is required.', 'بالتأكيد! نشجع الأسر على زيارة تيدي نست قبل اتخاذ القرار. خلال الزيارة يمكنك استكشاف مساحات التعلم ومقابلة الفريق والتعرف على نهجنا التعليمي وطرح أسئلتك. احجز زيارتك من الموقع دون الحاجة إلى تقديم طلب.')],
        [t('How does the school communicate with families?', 'كيف تتواصل المدرسة مع الأسر؟'), t('We believe that learning is a partnership between school and home. Through our Parent Portal, you can stay connected to your child’s daily activities, attendance, weekly schedules and learning updates. You’ll also receive important announcements and can submit requests or share concerns with our team.', 'نؤمن بأن التعلم شراكة بين المدرسة والمنزل. من خلال بوابة ولي الأمر تتابع أنشطة طفلك اليومية وحضوره وجدوله الأسبوعي وتقدمه، وتصلك الإعلانات المهمة، ويمكنك إرسال الطلبات أو مشاركة ملاحظاتك مع فريقنا.')],
      ].map(([q, a], i) => `<div class="qa r${i ? '' : ' open'}" style="--i:${i}"><h3><button type="button" aria-expanded="${!i}" aria-controls="qa-${i}" id="qb-${i}"><span>${q}</span><i aria-hidden="true"></i></button></h3><div class="qa-body" id="qa-${i}" role="region" aria-labelledby="qb-${i}"><div><p>${a}</p></div></div></div>`).join('')}
    </div>
  </div>
</section>`;

export const visit = ({ t, img, btn }) => `
<section class="sec sec-tint">
  <div class="wrap visit">
    <div>
      ${heading(t('Come visit us!', 'تفضل بزيارتنا!'))}
      <dl class="contact r">
        <div><dt>${t('Our location', 'موقعنا')}</dt><dd>${t('Fifth Settlement, New Cairo, Egypt', 'التجمع الخامس، القاهرة الجديدة، مصر')}</dd></div>
        <div><dt>${t('Give us a call', 'اتصل بنا')}</dt><dd><bdi dir="ltr">+20 1XX XXX XXXX</bdi></dd></div>
        <div><dt>${t('Drop us an email', 'راسلنا')}</dt><dd><a href="mailto:hello@teddynest.example">hello@teddynest.example</a></dd></div>
        <div><dt>${t('Working hours', 'ساعات العمل')}</dt><dd>${t('Sunday – Thursday', 'الأحد – الخميس')}<br>${t('7:30 AM – 4:00 PM', '٧:٣٠ ص – ٤:٠٠ م')}</dd></div>
      </dl>
      <div class="ready r"><strong>${t('Ready for the next little step?', 'مستعد للخطوة الصغيرة التالية؟')}</strong><p>${t('Come meet us or begin your child’s application.', 'تعال لمقابلتنا أو ابدأ طلب طفلك.')}</p><div class="row">${btn('book-tour', t('Book a school tour', 'احجز زيارة'))}${btn('apply', t('Apply online', 'قدّم الآن'), 'secondary')}</div></div>
    </div>
    <div class="map r"><div class="ph">${img('map', t('Illustrated map of the TeddyNest location in New Cairo', 'خريطة توضيحية لموقع تيدي نست في القاهرة الجديدة'), 1364, 910)}</div><span class="ping" aria-hidden="true"></span></div>
  </div>
</section>`;

export const cta = ({ btn }, title, text, first, second) => `
<section class="sec sec-tint cta"><div class="wrap cta-in">${heading(title, text)}<div class="row r">${btn(first[0], first[1])}${btn(second[0], second[1], 'secondary')}</div></div></section>`;

export const pageHero = ({ img, art }, { kicker, title, text, actions = '', photo, alt, w = 1122, h = 728 }) => `
<section class="sec sec-tint hero-page"><div class="wrap split">
  <div>${heading(title, text, kicker, 'h1')}${actions ? `<div class="row r">${actions}</div>` : ''}</div>
  <div class="hero-photo"><div class="ph mask">${img(photo, alt, w, h, 'loading="eager"')}</div><span class="float f1" aria-hidden="true">${art('sparkle')}</span><span class="float f2" aria-hidden="true">${art('leaf')}</span></div>
</div></section>`;
