/* ============================================================================
 *
 *   WEBSITE WORDS
 *   Everything guests read on the site lives in this one file.
 *
 *   ----------------------------------------------------------------------
 *   HOW TO EDIT  (you only ever change the words, nothing else)
 *   ----------------------------------------------------------------------
 *
 *   Every bit of text sits between two backticks, like this:
 *
 *       title: `Let us know if you can make it!`,
 *                ^----------- edit this bit -----------^
 *
 *   Rules:
 *     1. Only change the words BETWEEN the backticks.
 *     2. Leave the backticks ` and the comma , exactly where they are.
 *     3. Leave the word before the colon alone (that's the label, not text).
 *     4. Apostrophes are completely fine. Write don't, can't, Bechan's.
 *     5. To make a phrase stand out in darker text, wrap it in *stars*:
 *            `the big day is *Saturday 12th June* and we can't wait`
 *     6. [itinerary] turns into a link to the itinerary page. Keep it as is.
 *     7. [github] turns into the link to the code. Keep it as is.
 *     8. {others} turns into the names of the people someone is sharing a room
 *        with, and {count} into how many are in that room altogether. Both are
 *        only used in sharedRoom below. Keep them exactly as they are, curly
 *        brackets and all, or the names and the number won't appear.
 *
 *   ABOUT LINE BREAKS
 *     Longer text is split across several lines so you never have to scroll
 *     sideways. The website ignores those breaks and joins everything back
 *     into flowing paragraphs, so break lines wherever you like, or don't
 *     bother. Pressing Enter does NOT create a new paragraph on the site.
 *
 *   If something looks like code rather than words, leave it alone and ask.
 *
 * ========================================================================= */

export const COPY = {

  /* ======================= HOME / WELCOME POP-UP ======================= */
  home: {
    invitedLine: `You are cordially invited to the wedding of`,

    names: `Bechan & Ethan`,

    photoDate: `SATURDAY · 12TH JUNE 2027`,

    photoVenue: `Deer Park Country House · Devon, England`,

    rsvpButton: `RSVP NOW`,
  },

  /* ============================ RSVP PAGE ============================= */
  rsvp: {
    title: `Let us know if you can make it!`,

    saturday: `
      You can read the exact details in the [itinerary], but the big day is on
      *Saturday 12th June at Deer Park Country House, Honiton, starting at 1:30pm*.
      That'll be the main ceremony followed by the whole shebang.
    `,

    friday: `
      We will be having a much smaller (legal) wedding ceremony the evening
      before, *5pm Friday 11th June, at St Andrew's Church in Broadhembury
      village*. You are welcome to join us if you are in the area (and want to
      watch us get married twice!). We will be having drinks and some food at
      the Drewe Arms after the ceremony. The Drewe Arms is not only a
      30 second walk away from the church, but our panel of incredibly biased
      judges do regard it as the best pub in Devon, and possibly the World.
    `,

    // PLEASE DON'T TYPE DALE & CATHERINE'S ADDRESS HERE. This file is public on
    // the internet. The site prints the real address underneath this paragraph,
    // pulled from the private database, so just lead into it and stop.
    sundayBeforeAddress: `
      On Sunday 13th June Bechan's parents Dale & Catherine have very kindly
      offered to host a BBQ brunch back at their family home in Broadhembury;
      the address is:
    `,

    sundayAfterAddress: `
      There is a pool so bring your swimmers for a dip to cure your sore head.
      We don't want to make any premature promises but a hog roast has been
      thrown around as a possibility if enough folk are coming, so let us know
      if you fancy it.
    `,

    closing: `
      We can't wait to welcome you to Devon!
    `,

    // Shown above the room yes/no toggles, only for guests who have a room
    roomsIntro: `
      You lucky things! We have limited rooms at Deer Park for the Saturday
      night but we love you so much / want you to stay up late so we
      prioritised giving you a room. Please brag loudly at the wedding about
      how much better you are than the other guests and how much more we like
      you. We've put the price per night of the room beside the input, but if
      you'd rather sort out your own accommodation that's equally no issue.
      Just let us know and we'll give someone else the bragging rights.
    `,

    // Only shown to guests we've put in a room with people from other
    // invites. {others} becomes their names, {count} the number sharing.
    sharedRoom: `
      Quick note: we've put you down to share this room with *{others}*. The
      price above is for the whole room, split {count} ways between you. We
      figured you wouldn't mind in the slightest, but do give us a shout if
      you'd rather we sorted something else out.
    `,

    // Labels on the yes/no questions (short, so they stay on one line)
    saturdayQuestion: `Saturday 12th June — Deer Park Country House?`,
    fridayQuestion: `Friday 11th June — St Andrew's Church, Broadhembury?`,
    sundayQuestion: `Sunday 13th June — BBQ brunch at Bechan's family home?`,
    dietaryLabel: `DIETARY REQUIREMENTS (IF ANY)`,
    dietaryPlaceholder: `e.g. vegetarian, nut allergy, gluten free…`,
    emailLabel: `EMAIL — WE'LL SEND YOUR RSVP CONFIRMATION HERE`,

    // Buttons
    sendButton: `SEND RSVP`,
    updateButton: `UPDATE RSVP`,
    updateMyRsvpButton: `UPDATE MY RSVP`,

    // The confirmation box after someone submits
    confirmSentTitle: `RSVP RECEIVED`,
    confirmUpdatedTitle: `RSVP UPDATED`,
    confirmSentHeadline: `Thanks! We can't wait to see you.`,
    confirmUpdatedHeadline: `Got it, we've updated your answers.`,

    confirmWithEmail: `
      A confirmation is on its way to your inbox. Your answers are below, and
      you can change them any time.
    `,

    confirmWithoutEmail: `
      Your answers are saved and shown below. You can come back and change
      them any time.
    `,

    summaryIntro: `Here's what we've got on file for you:`,
  },

  /* ========================= ACCOMMODATION PAGE ======================== */
  stay: {
    titleWithRoom: `Accommodation`,
    titleWithoutRoom: `Places to Stay`,
    reservedBadge: `RESERVED FOR YOU`,

    reservedIntro: `
      Congrats! We've already reserved a room for you at Deer Park on the night
      of Saturday 12th June 2027.
    `,

    // The small print under the room prices. The prices themselves are not
    // written here on purpose: they come from the room list in the code, so
    // there's no way for this paragraph to end up disagreeing with the figure
    // shown right above it.
    rateNote: `
      Per room, per night, and that includes breakfast.
    `,

    rateClosing: `
      The room is yours if you'd like it, just confirm via your RSVP.
    `,

    elsewhereHeading: `Prefer to stay elsewhere?`,

    elsewhereIntro: `No problem at all. A few other options nearby:`,

    noRoomIntro: `
      We don't have a room booked for you at Deer Park, but there's plenty of
      lovely accommodation nearby in and around Honiton. Here are a few options
      to get you started.
    `,

    alsoWorthALook: `
      There are plenty of Airbnbs dotted around the area if you'd prefer, and
      if you'd rather stay somewhere bigger, Exeter and Taunton are the nearest
      larger towns with a wider range of places to stay.
    `,

    // The list of other places to stay. Price is just £, ££ or £££.
    // url is the place's own website, mapQuery is what gets looked up for the
    // directions link, so keep the address in it accurate.
    options: [
      {
        name: `The Pig at Combe`,
        price: `£££`,
        tag: `The splurge`,
        url: `https://www.thepighotel.com/at-combe/`,
        mapQuery: `The Pig at Combe, Gittisham, Honiton, EX14 3AD`,
        description: `
          The boujee option, and a very short drive from Deer Park. Beautiful
          grounds and a fantastic restaurant. Note they
          require a minimum 2-night stay on weekends.
        `,
      },
      {
        name: `Greyhound Country Inn`,
        price: `££`,
        tag: `Closest to us`,
        url: `https://www.greyhoundcountryinn.co.uk/`,
        mapQuery: `Greyhound Country Inn, Fenny Bridges, Honiton, EX14 3BJ`,
        description: `
          A big thatched free house with a beer garden, at Fenny Bridges on the
          old A30 just west of Honiton. That makes it about the nearest of these
          to Deer Park, and it does ten en-suite rooms above the pub.
        `,
      },
      {
        name: `The Heathfield Inn`,
        price: `££`,
        tag: `In town`,
        // No www: that subdomain 522s, the apex is the one that works
        url: `https://heathfieldinn.co.uk/`,
        mapQuery: `The Heathfield Inn, Walnut Road, Honiton, EX14 2UG`,
        description: `
          A 16th century thatched farmhouse on the edge of Honiton with seven
          rooms, a proper bar and a carvery on Sundays. Handy if you want to be
          able to walk into town.
        `,
      },
      {
        name: `Lakeview Manor`,
        price: `££`,
        tag: `Country house`,
        url: `https://www.lakeviewmanor.co.uk/`,
        mapQuery: `Lakeview Manor, Dunkeswell, Honiton, EX14 4SH`,
        description: `
          Out at Dunkeswell in the hills north of Honiton, sat in 45 acres of
          parkland with two fishing lakes and a restaurant looking over them.
          Rooms in the house and in converted barns, from around £99 a night.
        `,
      },
      {
        name: `Premier Inn Honiton`,
        price: `£`,
        tag: `Cheap and cheerful`,
        url: `https://www.premierinn.com/gb/en/hotels/england/devon/honiton/honiton.html`,
        mapQuery: `Premier Inn Honiton`,
        description: `
          Reliable, no-frills, and right in Honiton. The safe bet if you just
          need a bed and a shower.
        `,
      },
      {
        name: `Buckley Farmhouse`,
        price: `££`,
        tag: `Country B&B`,
        url: null,
        mapQuery: `Buckley Farmhouse, Sidmouth, Devon`,
        description: `
          A charming farmhouse B&B with excellent reviews, a little further out.
        `,
      },
    ],
  },

  /* =========================== ITINERARY PAGE ========================== */
  itinerary: {
    title: `The Weekend`,

    disclaimer: `
      Saturday times below (other than the ceremony itself) and the Sunday time
      are our best guesstimates, not gospel!
    `,

    mainEventBadge: `MAIN EVENT`,
    optionalBadge: ` OPTIONAL IF YOU CAN MAKE IT`,

    lunchWarning: `
      WE WOULD WANT THIS WARNING IF WE WERE GUESTS, SO WE'RE GIVING IT TO YOU:
      EAT LUNCH BEFOREHAND. YOU WON'T GET A PROPER FEED UNTIL THE EVENING.
    `,

    friday: {
      location: `St Andrew's Church, Broadhembury`,
      events: [
        { time: `5:00pm`, event: `Legal wedding ceremony` },
        { time: `Evening`, event: `Dinner & drinks at The Drewe Arms, Broadhembury` },
      ],
    },

    saturday: {
      location: `Deer Park Country House, Honiton`,
      events: [
        { time: `1:30pm`, event: `Wedding Ceremony Time` },
        { time: `2:30pm`, event: `Reception Drinks Time` },
        { time: `4:00pm`, event: `Dinner Time` },
        { time: `8:30pm`, event: `Party time` },
        { time: `9:30pm`, event: `Evening food top up for extra dancing fuel` },
        {
          time: `Midnight`,
          event: `
            Carriages. Move over from the dancefloor to the nightcap bar in the
            main house if you're hardcore
          `,
        },
      ],
    },

    sunday: {
      // Address comes from the database, so this is only the fallback wording
      locationFallback: `Bechan's family home, Broadhembury`,
      events: [
        { time: `11:00am`, event: `BBQ brunch and pool time` },
      ],
    },
  },

  /* =========================== WHAT TO DO PAGE ========================= */
  // Bechan's recommendations for filling the gaps in the weekend. Each place
  // has a mapQuery for its directions link; keep the addresses accurate or the
  // pin lands in the wrong town.
  whatToDo: {
    title: `Bechan's East Devon Guidebook`,

    intro: `
      There's a fair bit of weekend either side of the wedding itself, so here
      are our favourite ways to fill it.
    `,

    sections: [
      {
        heading: `Cafes`,
        body: `
          If you are around on Saturday morning and in search of food my first
          recommendation would be *Toast* in Honiton. There's a *Boston Tea
          Party* at the other end but that's more just for cakes (which Toast
          has as well).
        `,
        places: [
          { name: `Toast`, mapQuery: `Toast, 155 High Street, Honiton, EX14 1LQ` },
          { name: `Boston Tea Party`, mapQuery: `Boston Tea Party, High Street, Honiton` },
        ],
      },
      {
        heading: `Tat shop`,
        body: `
          GUYS. You have to go to *Fountain Antiques* (not for clothes but for
          STUFF). It is almost right opposite Toast and if you have the patience
          to wade through 2 huge floors of random (old) crap you might find some
          treasure i.e. my babysham beauties.
        `,
        places: [
          { name: `Fountain Antiques`, mapQuery: `Fountain Antiques Centre, High Street, Honiton` },
        ],
      },
      {
        heading: `Beaches (and cafes)`,
        body: `
          Further afield if you fancy a mooch down the beach and/or a dip in the
          sea, *Sidmouth* is your closest bet. *The Fort Cafe* on the front or
          *The Clock Tower* up the top in Connaught Gardens. There are also some
          cafes further in town and some shops to have a poke around in if you
          fancy. Special mention goes to *Beer* beach (pretty) and *Branscombe*
          (more remote but pretty).
        `,
        places: [
          { name: `Sidmouth seafront`, mapQuery: `Sidmouth Esplanade, Sidmouth, Devon` },
          { name: `The Fort Cafe`, mapQuery: `Fort Cafe, The Esplanade, Sidmouth, EX10 8NS` },
          { name: `The Clock Tower`, mapQuery: `Clock Tower Cafe, Connaught Gardens, Peak Hill Road, Sidmouth, EX10 8RZ` },
          { name: `Beer beach`, mapQuery: `Beer Beach, Beer, Seaton, Devon` },
          { name: `Branscombe`, mapQuery: `Branscombe Mouth Beach, Branscombe, Devon, EX12 3DP` },
        ],
      },
      {
        heading: `Park run (and cafes)`,
        body: `
          There is a park run at *Killerton House* on Saturday morning. Lovely
          grounds, the cafe is fine but room for improvement, the shop though
          is great and if you have a membership the house itself is really nice
          too.
        `,
        places: [
          { name: `Killerton House`, mapQuery: `Killerton House, Broadclyst, Exeter, EX5 3LE` },
        ],
      },
      {
        heading: `Walks`,
        body: `
          Finally there are LOADS of walks we can recommend. There are 3 that
          start and end in the village, one is about 1.5 miles but the other two
          are legit. The *Broadhembury Circular* a.k.a. the glider field walk,
          linked below, is the one we do all the time. For the others, open up
          AllTrails and search Broadhembury.
        `,
        places: [
          { name: `Broadhembury village`, mapQuery: `Broadhembury, Honiton, Devon, EX14 3NF` },
        ],
      },
    ],

    // Walk links, shown under the walks section. Named routes first, then
    // AllTrails itself for browsing. Add the other two village walks here when
    // we track down their pages.
    //
    // The last one is the bare home page on purpose: AllTrails' /search?q= URL
    // ignores the query and dumps you on a generic explore page, so the copy
    // above tells people to search the village rather than pretending a link
    // does it for them.
    walkLinks: [
      { label: `BROADHEMBURY CIRCULAR`, url: `https://www.alltrails.com/en-gb/trail/england/devon/broadhembury-circular` },
      { label: `MORE ON ALLTRAILS`,     url: `https://www.alltrails.com/` },
    ],
  },

  /* ============================ TRAVEL PAGE ============================ */
  travel: {
    title: `Getting There`,

    britainHeading: `I'm coming from London / other places in Britain`,

    britainTrains: `
      The nearest and easiest train station to the events is Tiverton Parkway,
      but there's also Honiton. For Londoners, your best bet if
      you're not driving is the Paddington train to Tiverton Parkway
      and a taxi from there.
    `,

    britainWales: `
      For the Welsh contingent, it's the M4 east and then the M5 south at
      Bristol, which is about two and a half hours from Cardiff if the traffic
      behaves. The Severn tolls have been gone since 2018 so you don't even
      need to dig out the loose change any more. On the train it's Cardiff
      Central to Bristol Temple Meads, then change there for Tiverton Parkway.
    `,

    irelandHeading: `I'm coming from Belfast / other places in Ireland`,

    ireland: `
      The 2 closest airports to Deer Park are Bristol and Exeter. In our
      experience it's normally easiest and cheapest to get a SleazyJet flight
      from Belfast to Bristol and a taxi from Bristol. Although Ryanair also do
      flights from Dublin to Bristol or Dublin to Exeter. For the more pampered
      passenger, we know you can get Aer Lingus or British Airways flights from
      Belfast or Dublin to Bristol or Exeter.
    `,

    elsewhereHeading: `I'm coming from anywhere else on Planet Earth`,

    elsewhere: `
      We have a few guests representing team USA, plus others coming from the
      wider world. We reckon you'll be getting a flight to London. Then you can
      just get a train from London Paddington to Tiverton Parkway and taxi the
      rest of the way as per the Londoner advice above.
    `,

    taxisHeading: `Local taxis`,

    taxisIntro: `
      Deer Park is out in the countryside, so you'll want a taxi booked in
      advance rather than hoping one turns up.
    `,

    taxis: [
      { name: `Sparkys Taxis`,    tel: `01404 47670`,   note: `Honiton. The one we use.` },
      { name: `Millstream Taxis`, tel: `01404 45825`,   note: `Honiton` },
      { name: `Hello Taxis`,      tel: `07535 554441`,  note: `Honiton High Street` },
      { name: `Regency Cars`,     tel: `01404 549300`,  note: `Honiton Business Park` },
      { name: `Aquarius Taxis`,   tel: `07882 002028`,  note: `Covers wider East Devon` },
    ],
  },

  /* ============================== FAQ PAGE ============================= */
  // Add new questions anywhere in this list EXCEPT after the last two about
  // the website — those two stay at the bottom as a reward for scrolling.
  faq: {
    title: `FAQ`,
    questions: [
      {
        q: `What's the dress code?`,
        a: `
          The short answer is Summer suits & dresses. For those of you that
          exist on Instagram, "funky formal" is Bechan's vibe of choice and she
          has a Pinterest link ready to go if you are unsure what that means.
          For most of you, Bechan (and occasionally Ethan) has almost certainly
          turned up to one of your events wearing something completely
          ridiculous, but normally pretty cool, so take this as your opportunity
          to return the favour. Btw Bechan doesn't care if you wear white. Not
          a joke.
        `,
      },
      {
        q: `Why Devon?`,
        a: `
          Broadhembury is pretty much Bechan's happy place. Dale & Catherine
          bought the house there around 30 years ago and have been taking the
          Thomas kids there every school holiday they possibly could ever since.
          Ethan couldn't believe real places like that existed in England and
          not just in Noddy or Postman Pat or Enid Blyton books.
          If we haven't already made you visit, we genuinely can't wait for you
          to come and see why we love it so much.
        `,
      },
      {
        q: `Can I buy you a present?`,
        a: `
          Of course the correct thing to do is to say your presence is gift
          enough, blah blah. But we love stuff too much, so yes please to any
          prezzies! We'll post a link to our gift registry here when we finally
          get our act together and make one.
        `,
      },
      {
        q: `What shoes should I wear?`,
        a: `
          Bechan will be wearing the most ridiculous high heels ever conceived
          by mankind (cool), but naturally as it's the Devon countryside, flat
          solid ground is by no means a guarantee. We'd recommend taking a pair
          of flats as a back up for the wobbly bits.
        `,
      },
      {
        q: `Can I park my car?`,
        a: `
          Deer Park has plenty of onsite parking so should be all good for the
          Saturday. For the Friday and Sunday, if you're coming to Broadhembury,
          the main square has a decent amount of parking but you may have to
          leave your car slightly up the road if that fills up.
        `,
      },
      {
        q: `Can I bring my kids?`,
        a: `
          Apologies to be a pain, but we're going adults only for this one. If
          you're able to wrangle grandparents or babysitters, we hope that allows
          you to relinquish all responsibility and maturity and properly let your
          hair down.
        `,
      },

      // ---- Keep these two last ----
      {
        q: `Who made the website?`,
        a: `
          Ethan being a weird computer guy, this was the main thing he could
          actually have a creative input on. So he's taken far too long fiddling
          about on weekends to make this.
        `,
      },
      {
        q: `I'm also a weird basement dweller computer guy, how did you make the website?`,
        a: `
          Built with Next.js (React), Tailwind CSS and Supabase for the database,
          hosted on Vercel. The whole retro desktop look is a half homage half
          rip off of the Windows 95 UI. You can steal my dodgy code if you want
          from the public GitHub repo at [github].
        `,
      },
    ],
  },
} as const
