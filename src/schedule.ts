export interface ContentItem {
  id: number;
  link: string;
  type: string;
  service: string;
  caption: string;
}

export interface ScheduledItem extends ContentItem {
  date: string; // YYYY-MM-DD
  dayOfWeek: string;
  dayLabel: string; // "Supplement Saturday", "Testimonial Tuesday", or ""
}

const contentData: ContentItem[] = [
  { id: 1, link: "https://f.io/8FaiIEhz", type: "TALKING HEAD", service: "SUPPLEMENTS", caption: "Ever feel like you catch every bug that goes around?\n\nYour immune system does a lot of quiet work behind the scenes, and sometimes it needs backup. IGY Immune Support & Recovery is built to help your body defend, recover, and bounce back faster. It\u2019s one of the simplest ways to give your daily wellness routine a real edge. Think of it as insurance for the life you don\u2019t want to put on pause.\n\nLearn more at serotonincenters.com or DM us with your questions.\n\n#SerotoninCenters #ImmuneSupport #Supplements #WellnessThatWorks #FeelYourBest" },
  { id: 2, link: "https://f.io/8I_aWcVy", type: "B-ROLL W/ TEXT", service: "HYPERBARIC OXYGEN THERAPY", caption: "POV: you just discovered hyperbaric oxygen therapy.\n\nInside the chamber, your body breathes pure oxygen at increased pressure, flooding your cells with the fuel they need to heal. People use it to speed up recovery, lower inflammation, boost energy, and sharpen mental clarity. It feels like pressing reset on your whole system. One session and you\u2019ll understand why our members keep coming back.\n\nCurious if it\u2019s right for you? Visit serotonincenters.com or DM us.\n\n#HyperbaricOxygenTherapy #HBOT #Recovery #SerotoninCenters #Longevity" },
  { id: 3, link: "https://f.io/NRxmRkoN", type: "TALKING HEAD", service: "SUPPLEMENTS", caption: "What if everything you needed for the day fit into one box?\n\nMeet HIM by Serotonin Nutraceuticals, a daily supplement system designed to cover the essentials most men miss. No more guessing which vitamins to stack or wondering if you\u2019re actually getting enough. Each pack is built to support energy, focus, and overall performance. Simple, intentional, and made to keep you running at your best.\n\nGrab yours at serotonincenters.com or DM us to learn more.\n\n#Supplements #MensHealth #SerotoninCenters #DailyEssentials #Optimized" },
  { id: 4, link: "https://f.io/BPdi19fM", type: "GRAPHIC CAROUSEL", service: "SUPPLEMENTS", caption: "Two supplements almost everyone is missing.\n\nMost of us have dietary gaps we don\u2019t even realize. Vitamin D is crucial for bone health, immune function, mood, and muscle, and it\u2019s hard to get enough if you\u2019re indoors a lot or live somewhere with less sun. Omega-3 fatty acids support your heart and brain and help reduce inflammation, but your body can\u2019t produce them on its own. A little intention here goes a long way for how you feel every day.\n\nPick yours up at your local Serotonin Center. Visit serotonincenters.com or DM us.\n\n#VitaminD #Omega3 #Supplements #SerotoninCenters #WellnessTips" },
  { id: 5, link: "https://f.io/b5Cvf4hS", type: "GRAPHIC CAROUSEL", service: "RED LIGHT THERAPY", caption: "Could a few minutes of red light really change your skin and your recovery?\n\nRed light therapy is one of those treatments that quietly does it all. On the skin side, it boosts collagen production, softens wrinkles, and helps fade scars and sun damage for a healthier complexion. On the recovery side, it reduces inflammation and pain from things like arthritis, muscle strains, and tendonitis. It works by increasing circulation so your body can heal itself faster.\n\nBook your red light session at serotonincenters.com or DM us.\n\n#RedLightTherapy #SkinHealth #Recovery #SerotoninCenters #GlowFromWithin" },
  { id: 6, link: "https://f.io/b5Cvf4hS", type: "GRAPHIC CAROUSEL", service: "PRP", caption: "Your body has a built-in repair kit. What if you could amplify it?\n\nPRP (platelet-rich plasma) taps into the healing power already inside you. We draw a small amount of your blood, concentrate the platelets, and reintroduce them where your body needs to regenerate, whether that\u2019s your skin, hair, or joints. It\u2019s a natural way to stimulate collagen, restore, and rejuvenate. Real results, powered by your own biology.\n\nLearn if PRP is right for you at serotonincenters.com or DM us.\n\n#PRP #PlateletRichPlasma #Regeneration #SerotoninCenters #NaturalHealing" },
  { id: 7, link: "https://f.io/ctWd6rD1", type: "GRAPHIC CAROUSEL", service: "HORMONE REPLACEMENT THERAPY", caption: "Balancing your hormones might be simpler than you think.\n\nTwo of the most powerful tools for hormonal health are completely free: movement and sleep. Daily activity, from a morning jog to an evening yoga flow, releases endorphins and helps regulate stress hormones. Quality sleep is when your body does its deepest repair, lowering cortisol and letting growth and recovery hormones do their work. Our health coaches can help you build a rhythm that supports your body naturally.\n\nTalk to a health coach at serotonincenters.com or DM us.\n\n#HormonalBalance #HormoneHealth #SleepWell #SerotoninCenters #HealthCoaching" },
  { id: 8, link: "https://f.io/sfyDF59a", type: "B-ROLL W/ TEXT", service: "RED LIGHT THERAPY", caption: "Living with nagging muscle or joint pain? Read this.\n\nRed light therapy can be a game changer for pain relief. It works by decreasing inflammation and increasing circulation, helping to soothe sore muscles and aching joints. No medication and no downtime, just your body\u2019s natural healing, accelerated. It\u2019s recovery that actually feels good.\n\nReady to feel better? Visit serotonincenters.com or DM us.\n\n#RedLightTherapy #PainRelief #Recovery #SerotoninCenters #Inflammation" },
  { id: 9, link: "https://f.io/9jJ54lvg", type: "B-ROLL W/ TEXT", service: "RED LIGHT THERAPY", caption: "Give your body a reason to feel brand new.\n\nRed light therapy is one of the easiest ways to revitalize your skin and your overall wellness. A few relaxing minutes under the light help boost circulation, support collagen, and leave you feeling recharged from the inside out. It\u2019s the kind of self-care that works while you simply relax. Small habit, big difference.\n\nRevitalize your wellness at serotonincenters.com or DM us.\n\n#RedLightTherapy #Wellness #SelfCare #SerotoninCenters #Revitalize" },
  { id: 10, link: "https://f.io/GIsigY3C", type: "ERIC CASABURI (CEO) TALKING HEAD", service: "HORMONE REPLACEMENT THERAPY", caption: "Put five people in a room and one prescription will never fit them all.\n\nDifferent ages, bodies, and goals mean there\u2019s no one-size-fits-all approach to hormone optimization. At Serotonin Centers, we start with a comprehensive lab panel and an in-person medical evaluation. Then we combine all of your data to build a protocol that\u2019s truly yours, and we optimize it over time based on how you respond. That\u2019s how real, lasting results happen.\n\nStart your personalized plan at serotonincenters.com or DM us.\n\n#HormoneOptimization #HRT #PersonalizedMedicine #SerotoninCenters #Wellness" },
  { id: 11, link: "https://f.io/zRfYdhwe", type: "ERIC CASABURI (CEO) TALKING HEAD", service: "MEDICAL WEIGHT LOSS", caption: "There\u2019s no one-size-fits-all shoe for hormone replacement therapy.\n\nEvery individual has a different need, and no algorithm can solve something as complex as optimizing your hormones. That\u2019s why we never use cookie-cutter protocols. We run a comprehensive lab panel, do an in-person medical evaluation, and create a plan built specifically around you. Then we check in periodically to make sure you\u2019re responding the way you should, adjusting along the way.\n\nGet a plan made for you at serotonincenters.com or DM us.\n\n#HRT #HormoneHealth #PersonalizedCare #SerotoninCenters #Optimization" },
  { id: 12, link: "https://f.io/uqFQMn0e", type: "ERIC CASABURI (CEO) TALKING HEAD", service: "MEDICAL WEIGHT LOSS", caption: "Losing weight and losing fat are not the same thing.\n\nOn a medical weight loss program, the real goal is changing body composition, not just the number on the scale. Weight loss medications can be indiscriminate, stripping muscle along with fat if you\u2019re not careful. That\u2019s why we track your ratios with DEXA and body scans and pair your plan with the right protein, essential amino acids, and exercise. The medication is a tool for the outcome, not the entire mechanism.\n\nDo weight loss the right way at serotonincenters.com or DM us.\n\n#MedicalWeightLoss #BodyComposition #FatLoss #SerotoninCenters #HealthyWeightLoss" },
  { id: 13, link: "https://f.io/bNLPElnf", type: "KIM CASABURI (FOUNDER) TALKING HEAD", service: "MEDICAL WEIGHT LOSS", caption: "Struggling to lose the baby weight? You\u2019re not doing it wrong.\n\nAfter having kids, your body and metabolism change in ways willpower alone can\u2019t fix. Medical weight loss looks at what\u2019s really going on beneath the surface, your hormones, metabolism, and body composition, so your plan actually works for the body you have now. It\u2019s support and science, not shame. You deserve to feel like yourself again.\n\nVisit serotonincenters.com or DM us to start your journey.\n\n#MedicalWeightLoss #PostpartumHealth #MomLife #SerotoninCenters #FeelYourBest" },
  { id: 14, link: "https://f.io/i7aMZuta", type: "KIM CASABURI (FOUNDER) TALKING HEAD", service: "HORMONE REPLACEMENT THERAPY", caption: "Kim\u2019s hormone story might sound a lot like yours.\n\nBefore founding Serotonin Centers, Kim experienced firsthand how off-balance hormones can quietly drain your energy, mood, and sense of self. Hormone optimization changed that, and it\u2019s why she\u2019s so passionate about helping others find the same relief. You don\u2019t have to settle for \u2018just getting older.\u2019 The right plan can help you feel like you again.\n\nVisit serotonincenters.com or DM us to learn more.\n\n#HormoneHealth #HRT #WomensHealth #SerotoninCenters #FeelLikeYou" },
  { id: 15, link: "https://f.io/H0e4rz03", type: "KIM CASABURI (FOUNDER) TALKING HEAD", service: "HORMONE REPLACEMENT THERAPY", caption: "Thinking about ordering hormones online? Please read this first.\n\nHormones aren\u2019t a one-click purchase, they\u2019re powerful, and they need real medical oversight. Buying online usually means no lab work, no provider monitoring, and no plan tailored to your body, which can be both risky and ineffective. At Serotonin Centers, your protocol is built on real data and supervised by professionals who adjust as you go. Your health is worth doing right.\n\nDo it safely at serotonincenters.com or DM us.\n\n#HormoneHealth #HRT #SafetyFirst #SerotoninCenters #MedicalSupervision" },
  { id: 16, link: "https://f.io/k4xAZhdA", type: "KIM CASABURI (FOUNDER) TALKING HEAD", service: "HORMONE REPLACEMENT THERAPY", caption: "What if your weight loss struggle is actually a hormone issue?\n\nHormones and weight are deeply connected, and when one is off, the other often follows. That\u2019s why medical weight loss and hormone optimization work so well together. By addressing both at once, we help your body respond the way it\u2019s supposed to instead of fighting against you. It\u2019s a more complete approach to feeling and looking your best.\n\nVisit serotonincenters.com or DM us to learn more.\n\n#HormoneHealth #MedicalWeightLoss #SerotoninCenters #WomensHealth #Balance" },
  { id: 17, link: "https://f.io/WVZaEebL", type: "KIM CASABURI (FOUNDER) TALKING HEAD", service: "HORMONE REPLACEMENT THERAPY", caption: "If your body feels different lately, it\u2019s not your fault.\n\nFatigue, weight gain, mood swings, low libido, so often these get blamed on willpower or \u2018just aging.\u2019 The truth is that shifting hormones are usually the real culprit, and they\u2019re not something you caused. The good news? They\u2019re treatable. With the right plan, you can get your energy, mood, and confidence back.\n\nVisit serotonincenters.com or DM us to feel like yourself again.\n\n#HormoneHealth #HRT #ItsNotYourFault #SerotoninCenters #WomensWellness" },
  { id: 18, link: "https://f.io/b9FHRR3X", type: "KIM CASABURI (FOUNDER) EVENT SPEAKING", service: "HORMONE REPLACEMENT THERAPY", caption: "When Kim talks hormones, people lean in.\n\nCatching Kim live means hearing real talk about what hormone optimization can do for your energy, mood, and quality of life. No fluff and no fear-mongering, just honest education from someone who\u2019s lived it and built a brand around helping others. These are the conversations that change how people think about aging. And it\u2019s only the beginning.\n\nVisit serotonincenters.com or DM us to learn more.\n\n#HormoneHealth #HRT #SerotoninCenters #WomensWellness #Education" },
  { id: 19, link: "https://f.io/k90MEPDA", type: "KIM CASABURI (FOUNDER) EVENT SPEAKING", service: "HORMONE REPLACEMENT THERAPY", caption: "The room got quiet when she said this about hormones.\n\nHormone health is finally getting the spotlight it deserves, and Kim is leading that conversation. From energy and sleep to mood and metabolism, optimized hormones touch nearly every part of how you feel each day. Hearing it explained simply makes it click, this isn\u2019t about vanity, it\u2019s about vitality. Knowledge like this is the first step to feeling better.\n\nVisit serotonincenters.com or DM us to start.\n\n#HormoneHealth #HRT #SerotoninCenters #Vitality #WellnessEducation" },
  { id: 20, link: "https://f.io/SOZdc5Bp", type: "HERO VIDEO SPOT", service: "HERO VIDEO SPOT", caption: "Imagine having someone in your corner for your health every single day.\n\nThat\u2019s what a Serotonin Centers health coach is. We don\u2019t hand you a plan and wish you luck, we walk alongside you and adjust as your body and life change. From nutrition and movement to hormones and recovery, it all comes together under one roof. This is what whole-person wellness actually looks like.\n\nMeet your team at serotonincenters.com or DM us.\n\n#HealthCoaching #Wellness #SerotoninCenters #WholePersonHealth #FeelYourBest" },
  { id: 21, link: "https://f.io/qaJdGpPS", type: "USER GENERATED CONTENT", service: "NEO EMSCULPT", caption: "She tried NEO Emsculpt, and here\u2019s what really happened.\n\nNEO Emsculpt builds muscle and burns fat at the same time, with zero gym required. In a single session, it triggers thousands of muscle contractions to tone and strengthen areas like your abs and glutes. No surgery and no downtime, just real, visible definition. Hear it straight from someone who\u2019s seen the results.\n\nSee if it\u2019s for you at serotonincenters.com or DM us.\n\n#Emsculpt #NEOEmsculpt #BodyContouring #SerotoninCenters #MuscleAndFat" },
  { id: 22, link: "https://f.io/4yZk6MkC", type: "USER GENERATED CONTENT", service: "HORMONE REPLACEMENT THERAPY", caption: "Liz didn\u2019t expect hormone therapy to change this much.\n\nWhen your hormones are dialed in, the difference shows up everywhere, energy, mood, sleep, and that overall feeling of being yourself again. Liz\u2019s story is one of so many from members who finally stopped settling for \u2018fine.\u2019 Real people, real results, real lives changed. This is what optimization feels like.\n\nStart your story at serotonincenters.com or DM us.\n\n#HormoneHealth #HRT #RealResults #SerotoninCenters #FeelLikeYou" },
  { id: 23, link: "https://f.io/JbdQKA9R", type: "USER GENERATED CONTENT", service: "HORMONE REPLACEMENT THERAPY", caption: "Melissa\u2019s only regret? Not starting sooner.\n\nHormone optimization isn\u2019t about chasing youth, it\u2019s about reclaiming how good your body is capable of feeling. For Melissa, that meant more energy, a better mood, and renewed confidence. Stories like hers are exactly why we do what we do. Your turn could be next.\n\nVisit serotonincenters.com or DM us to begin.\n\n#HormoneHealth #HRT #RealResults #SerotoninCenters #WomensWellness" },
  { id: 24, link: "https://f.io/8inWU1EQ", type: "USER GENERATED CONTENT", service: "HORMONE REPLACEMENT THERAPY", caption: "Still on the fence about hormone therapy? Hear Liz out.\n\nThe hardest part is often just starting, but the payoff can be life-changing. With a personalized, medically supervised plan, hormone optimization helps your body run the way it\u2019s meant to. Liz felt the difference, and she\u2019s not looking back. Sometimes the best decision is the one you almost didn\u2019t make.\n\nTake the first step at serotonincenters.com or DM us.\n\n#HormoneHealth #HRT #SerotoninCenters #RealResults #Optimization" },
  { id: 25, link: "https://f.io/IzE_L94r", type: "USER GENERATED CONTENT", service: "HORMONE REPLACEMENT THERAPY", caption: "Alexandra got her energy back, and here\u2019s how.\n\nWhen hormones fall out of balance, everything feels harder than it should. A tailored hormone optimization plan helped Alexandra feel more like herself, with more energy, a better mood, and renewed confidence. Her experience is a reminder that you don\u2019t have to just push through feeling \u2018off.\u2019 Help is closer than you think.\n\nVisit serotonincenters.com or DM us to learn more.\n\n#HormoneHealth #HRT #RealResults #SerotoninCenters #EnergyRestored" },
  { id: 26, link: "https://f.io/Klf8bGmN", type: "TESTIMONIAL", service: "MEDICAL WEIGHT LOSS", caption: "Testimonial Tuesday: this weight loss journey hits different.\n\nThere\u2019s nothing like hearing real results in someone\u2019s own words. Through our medical weight loss program, members lose fat the healthy way, with science, support, and a plan built around their body. It\u2019s not a quick fix, it\u2019s a sustainable transformation. Stories like this are why we love what we do.\n\nStart your transformation at serotonincenters.com or DM us.\n\n#MedicalWeightLoss #TestimonialTuesday #RealResults #SerotoninCenters #HealthyWeightLoss" },
  { id: 27, link: "https://f.io/E7VE1a4G", type: "TESTIMONIAL", service: "HEALTH COACHING", caption: "What happens when you finally have a coach in your corner?\n\nThis member found out. With dedicated health coaching, they got personalized guidance, real accountability, and a plan that actually fit their life. The result wasn\u2019t just better habits, it was a whole new relationship with their health. Real support makes all the difference.\n\nFind your coach at serotonincenters.com or DM us.\n\n#HealthCoaching #RealResults #SerotoninCenters #Accountability #Wellness" },
  { id: 28, link: "https://f.io/FsXCb0oU", type: "TESTIMONIAL", service: "HORMONE REPLACEMENT THERAPY", caption: "This is what feeling like yourself again sounds like.\n\nHear directly from a member whose life changed through hormone optimization. More energy, better sleep, a brighter mood, the everyday wins add up to something big. Their words say it better than we ever could. This is the kind of result we work for.\n\nVisit serotonincenters.com or DM us to start your story.\n\n#HormoneHealth #HRT #Testimonial #SerotoninCenters #RealResults" },
  { id: 29, link: "https://f.io/ddg2PV3A", type: "TESTIMONIAL", service: "HEALTH COACHING", caption: "Real talk: change is easier when you\u2019re not doing it alone.\n\nThis member\u2019s results speak for themselves, but it\u2019s the support behind them that made it stick. Our health coaches help you set realistic goals, stay accountable, and adapt as life happens. It\u2019s wellness that works in the real world, not just on paper. Proof that the right guidance changes everything.\n\nVisit serotonincenters.com or DM us to get started.\n\n#HealthCoaching #Testimonial #SerotoninCenters #Wellness #RealResults" },
  { id: 30, link: "https://f.io/BBGkrUBx", type: "KIM CASABURI (FOUNDER) EVENT SPEAKING", service: "HORMONE REPLACEMENT THERAPY", caption: "Sometimes the most powerful health advice comes off the cuff.\n\nIn this raw, unscripted moment, Kim breaks down why hormone health matters at every age. Optimized hormones aren\u2019t a luxury, they shape your energy, mood, sleep, and long-term vitality. Hearing it explained so simply makes you wonder why no one told you sooner. Education like this is where feeling better begins.\n\nVisit serotonincenters.com or DM us to learn more.\n\n#HormoneHealth #HRT #SerotoninCenters #Vitality #WellnessEducation" },
];

function getTypeCategory(type: string): string {
  if (type.includes("TALKING HEAD")) return "TALKING HEAD";
  if (type.includes("EVENT SPEAKING")) return "EVENT SPEAKING";
  if (type === "B-ROLL W/ TEXT") return "B-ROLL";
  if (type === "GRAPHIC CAROUSEL") return "CAROUSEL";
  if (type === "HERO VIDEO SPOT") return "HERO VIDEO";
  if (type === "USER GENERATED CONTENT") return "UGC";
  if (type === "TESTIMONIAL") return "TESTIMONIAL";
  return type;
}

export function buildSchedule(): ScheduledItem[] {
  const startDate = new Date(2026, 5, 8); // June 8, 2026 (Monday)
  const days: { date: string; dayOfWeek: string; dayNum: number }[] = [];
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  for (let i = 0; i < 30; i++) {
    const d = new Date(startDate);
    d.setDate(d.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    days.push({
      date: `${yyyy}-${mm}-${dd}`,
      dayOfWeek: dayNames[d.getDay()],
      dayNum: d.getDay(),
    });
  }

  // Separate content pools
  const supplements = contentData.filter((c) => c.service === "SUPPLEMENTS"); // ids 1,3,4
  const testimonials = contentData.filter((c) => c.type === "TESTIMONIAL"); // ids 26,27,28,29
  const remaining = contentData.filter(
    (c) => c.service !== "SUPPLEMENTS" && c.type !== "TESTIMONIAL"
  );

  const schedule: ScheduledItem[] = [];
  const usedIds = new Set<number>();

  // Saturdays: June 13 (day 5), June 20 (day 12), June 27 (day 19), July 4 (day 26)
  // Tuesdays: June 9 (day 1), June 16 (day 8), June 23 (day 15), June 30 (day 22), July 7 (day 29)

  const saturdayIndices = days
    .map((d, i) => (d.dayNum === 6 ? i : -1))
    .filter((i) => i >= 0);
  const tuesdayIndices = days
    .map((d, i) => (d.dayNum === 2 ? i : -1))
    .filter((i) => i >= 0);

  // Assign supplements to Saturdays (3 supplements, 4 Saturdays)
  const satAssignments: (ContentItem | null)[] = [];
  for (let i = 0; i < saturdayIndices.length; i++) {
    if (i < supplements.length) {
      satAssignments.push(supplements[i]);
      usedIds.add(supplements[i].id);
    } else {
      satAssignments.push(null); // will fill from remaining
    }
  }

  // Assign testimonials to Tuesdays (4 testimonials, 5 Tuesdays)
  const tueAssignments: (ContentItem | null)[] = [];
  for (let i = 0; i < tuesdayIndices.length; i++) {
    if (i < testimonials.length) {
      tueAssignments.push(testimonials[i]);
      usedIds.add(testimonials[i].id);
    } else {
      tueAssignments.push(null); // will fill from remaining
    }
  }

  // Pre-assign locked slots
  const locked: Map<number, { item: ContentItem; label: string }> = new Map();
  satAssignments.forEach((item, i) => {
    if (item) {
      locked.set(saturdayIndices[i], {
        item,
        label: "Supplement Saturday",
      });
    }
  });
  tueAssignments.forEach((item, i) => {
    if (item) {
      locked.set(tuesdayIndices[i], {
        item,
        label: "Testimonial Tuesday",
      });
    }
  });

  // Build the pool of remaining items to fill gaps, shuffled for variety
  // We want to maximize format diversity, so sort remaining by type category
  // and interleave them
  const remainingPool = remaining.filter((c) => !usedIds.has(c.id));

  // Group by type category
  const byCategory: Map<string, ContentItem[]> = new Map();
  for (const item of remainingPool) {
    const cat = getTypeCategory(item.type);
    if (!byCategory.has(cat)) byCategory.set(cat, []);
    byCategory.get(cat)!.push(item);
  }

  // Interleave: round-robin through categories
  const interleaved: ContentItem[] = [];
  const categoryQueues = Array.from(byCategory.values());
  let maxLen = Math.max(...categoryQueues.map((q) => q.length));
  for (let i = 0; i < maxLen; i++) {
    for (const queue of categoryQueues) {
      if (i < queue.length) {
        interleaved.push(queue[i]);
      }
    }
  }

  let fillIndex = 0;

  // Now build the final schedule
  for (let i = 0; i < 30; i++) {
    const day = days[i];

    if (locked.has(i)) {
      const { item, label } = locked.get(i)!;
      schedule.push({
        ...item,
        date: day.date,
        dayOfWeek: day.dayOfWeek,
        dayLabel: label,
      });
    } else {
      // Check if this is an unfilled Saturday or Tuesday
      const isSatGap = satAssignments.some(
        (a, si) => a === null && saturdayIndices[si] === i
      );
      const isTueGap = tueAssignments.some(
        (a, ti) => a === null && tuesdayIndices[ti] === i
      );

      // Try to avoid same type as previous day
      let chosen: ContentItem | null = null;
      const prevType =
        schedule.length > 0
          ? getTypeCategory(schedule[schedule.length - 1].type)
          : "";

      // Look ahead in pool for a different type
      for (let j = fillIndex; j < interleaved.length; j++) {
        if (getTypeCategory(interleaved[j].type) !== prevType) {
          chosen = interleaved[j];
          // Remove from pool
          interleaved.splice(j, 1);
          break;
        }
      }

      // If nothing different found, just take next
      if (!chosen && interleaved.length > 0) {
        chosen = interleaved.shift()!;
      }

      if (chosen) {
        let label = "";
        if (isSatGap) label = "Supplement Saturday";
        if (isTueGap) label = "Testimonial Tuesday";

        schedule.push({
          ...chosen,
          date: day.date,
          dayOfWeek: day.dayOfWeek,
          dayLabel: label,
        });
      }
    }
  }

  return schedule;
}

export const schedule = buildSchedule();

export function getTypeColor(type: string): string {
  const cat = getTypeCategory(type);
  const colors: Record<string, string> = {
    "TALKING HEAD": "bg-blue-500/20 text-blue-400 border-blue-500/30",
    "EVENT SPEAKING": "bg-purple-500/20 text-purple-400 border-purple-500/30",
    "B-ROLL": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "CAROUSEL": "bg-amber-500/20 text-amber-400 border-amber-500/30",
    "HERO VIDEO": "bg-rose-500/20 text-rose-400 border-rose-500/30",
    "UGC": "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    "TESTIMONIAL": "bg-pink-500/20 text-pink-400 border-pink-500/30",
  };
  return colors[cat] || "bg-zinc-500/20 text-zinc-400 border-zinc-500/30";
}

export function getServiceColor(service: string): string {
  const colors: Record<string, string> = {
    "SUPPLEMENTS": "text-green-400",
    "HYPERBARIC OXYGEN THERAPY": "text-sky-400",
    "RED LIGHT THERAPY": "text-red-400",
    "PRP": "text-orange-400",
    "HORMONE REPLACEMENT THERAPY": "text-violet-400",
    "MEDICAL WEIGHT LOSS": "text-yellow-400",
    "HEALTH COACHING": "text-teal-400",
    "NEO EMSCULPT": "text-fuchsia-400",
    "HERO VIDEO SPOT": "text-rose-400",
  };
  return colors[service] || "text-zinc-400";
}

export { getTypeCategory };
