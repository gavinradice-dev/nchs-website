/* =====================================================================
   NORTH CASTLE HISTORICAL SOCIETY — WEBSITE SETTINGS
   =====================================================================
   Everything volunteers change on the website lives in this one file.

   How to edit safely:
   • Only change the words between the "double quotes".
   • Keep every comma, quote mark and bracket where it is.
   • Never type a plain " inside your words. Use ’ or “ ” instead.
   • Lines that start with // are notes for you. The website ignores them.
   • After you save, wait a minute, then check the website.
     If a red bar says something is wrong, see README.md, "Fixing a mistake".
   ===================================================================== */

var SITE = {

  // Opening hours, shown on the home page, the Visit page and the footer.
  hoursShort: "Wednesdays & Sundays, 2–4 pm",

  // The short address, shown on the last home page photo.
  addressLine: "440 Bedford Road, Armonk",

  // The full mailing address, shown on Visit, Join & Give and the footer.
  addressFull: "440 Bedford Road, Armonk, NY 10504",

  // Phone number. Write it the way people should see it.
  phone: "914-273-4510",

  // Email address. Every form on the site sends to this address.
  email: "northcastlehistoricalsociety@gmail.com",


  // ---------------------------------------------------------------
  // THE NOTE FROM THE TAVERN (home page). Any trustee can rewrite it.
  // ---------------------------------------------------------------
  note: {
    // The heading above the note.
    title: "A note from the tavern",

    // When it was written, e.g. "March 2027".
    date: "October 2026",

    // One line per paragraph. To add a paragraph, copy a line,
    // keep the quotes, and put a comma between paragraphs.
    paragraphs: [
      "Welcome to Smith’s Tavern. For more than two centuries this building has been where North Castle met: to vote, to collect its mail and to settle the town’s business.",
      "Today it is kept open entirely by volunteers. Stop by on a Wednesday or Sunday afternoon and one of us will show you around. If you’d like to help keep the doors open, we’d love to have you as a member."
    ],

    // Who the note is from.
    signedBy: "The Trustees of the North Castle Historical Society"
  },


  // ---------------------------------------------------------------
  // LINKS. Change an address here and every button that uses it updates.
  // Elsewhere in this file, a button's link can be one of these names
  // (like "newsletter") or a full web address starting with https://
  // ---------------------------------------------------------------
  links: {
    // Membership sign-up page.
    membership: "https://north-castle-historical-society.square.site/",
    // Donation page.
    donate: "https://north-castle-historical-society.square.site/",
    // Shop (the North Castle book and other items).
    shop: "https://north-castle-historical-society.square.site/",
    // Email newsletter sign-up form.
    newsletter: "https://vr2.verticalresponse.com/s/websitesignupform0316201994047am",
    // The Society’s Facebook page.
    facebook: "https://www.facebook.com/p/North-Castle-Historical-Society-100057419981130/",
    // Digitized North Castle newspapers.
    newspapers: "http://northcastle.advantage-preservation.com/",
    // North Castle History booklets on the Town website.
    booklets: "https://northcastleny.com/207/Historical-Society-Documents",
    // Old maps of North Castle in the David Rumsey Map Collection.
    maps: "https://www.davidrumsey.com/luna/servlet/view/search?q=north%20castle%20ny&annotSearch=",
    // North Castle Public Library local history page.
    library: "https://www.northcastlelibrary.org/historical-resources/historical_resources.htm",
    // List of North Castle’s Civil War soldiers (library PDF).
    civilWar: "http://www.northcastlelibrary.org/historical-resources/North%20Castle%27s%20Civil%20War%20Soldiers.pdf",
    // Friends of Miller House.
    millerHouse: "http://www.friendsofmillerhouse.org/",
    // Follow the French audio tour (TravelStorys).
    followTheFrench: "https://www.travelstorys.com/",
    // Wikipedia article about Smith’s Tavern.
    wikipedia: "https://en.wikipedia.org/wiki/Smith_Tavern",
    // Google Maps directions to the tavern.
    maps_directions: "https://www.google.com/maps/search/?api=1&query=440+Bedford+Road+Armonk+NY+10504"
  },


  // ---------------------------------------------------------------
  // EVENTS (Events page, and the next three on the home page).
  //
  // To add an event: copy the example below (everything from { to },),
  // paste it right under the line "events: [", remove the // marks,
  // and fill it in.
  //
  // date:   the day as "YYYY-MM-DD", e.g. "2027-04-11" for April 11, 2027.
  //         The day after it, the event moves to Past by itself.
  //         Don’t know the day yet? Leave it as "" and fill in mon and day.
  // mon:    short month for the calendar square, e.g. "APR" (only used without a date).
  // day:    day for the calendar square, e.g. "11" or "—" (only used without a date).
  // when:   the day and time in words.
  // where:  the place.
  // desc:   one or two sentences about it.
  // button: the words on the button, e.g. "Get tickets".
  // link:   where the button goes: a name from LINKS above, or a full address.
  //         Leave both button and link as "" for no button.
  //
  // Example to copy:
  //
  // {
  //   title:  "Annual meeting",
  //   date:   "2027-04-11",
  //   mon:    "",
  //   day:    "",
  //   when:   "Sunday, April 11, 2027, 3 pm",
  //   where:  "Whippoorwill Hall, North Castle Library",
  //   desc:   "Members elect trustees and hear the year’s report, followed by a talk.",
  //   button: "Get the newsletter",
  //   link:   "newsletter"
  // },
  // ---------------------------------------------------------------
  events: [
    {
      title:  "Winter Walk open house",
      date:   "",
      mon:    "DEC",
      day:    "—",
      when:   "December, date coming soon",
      where:  "Smith’s Tavern",
      desc:   "The tavern opens during the Bedford Road Winter Walk: lit rooms, docents in period dress and carolers on the street outside.",
      button: "Follow on Facebook",
      link:   "facebook"
    },
    {
      title:  "Annual meeting",
      date:   "",
      mon:    "SPRING",
      day:    "—",
      when:   "Spring, date coming soon",
      where:  "North Castle",
      desc:   "Members elect trustees and hear the year’s report, followed by a talk and a reception. Everyone is welcome.",
      button: "Get the newsletter",
      link:   "newsletter"
    },
    {
      title:  "Partners in Preservation dinner, 2025",
      date:   "2025-10-06",
      mon:    "",
      day:    "",
      when:   "Monday, October 6, 2025, 6 pm",
      where:  "Fortina, 17 Maple Avenue, Armonk",
      desc:   "Our yearly fundraising dinner for the Society’s four historic buildings.",
      button: "",
      link:   ""
    },
    {
      title:  "Annual meeting: North Castle, a Revolutionary Town",
      date:   "2025-04-06",
      mon:    "",
      day:    "",
      when:   "Sunday, April 6, 2025, 3 pm",
      where:  "Whippoorwill Hall, North Castle Library",
      desc:   "Part of the town’s Revolutionary War 250 programs, with a reception afterward.",
      button: "",
      link:   ""
    }
  ],


  // ---------------------------------------------------------------
  // ANY TIME (the "Any time" tab on the Events page): things people
  // can do on any visit. Same fields as events, without a date.
  // ---------------------------------------------------------------
  anytime: [
    {
      title:  "Docent-led tours",
      mon:    "WED",
      day:    "SUN",
      when:   "Wednesdays and Sundays, 2–4 pm",
      where:  "Smith’s Tavern",
      desc:   "Walk in and a volunteer will show you all four buildings and the herb garden.",
      button: "Get directions",
      link:   "maps_directions"
    },
    {
      title:  "Follow the French audio tour",
      mon:    "ANY",
      day:    "DAY",
      when:   "Self-guided, any time",
      where:  "Around North Castle",
      desc:   "A free TravelStorys driving tour of the town’s Revolutionary War sites.",
      button: "Get the app",
      link:   "followTheFrench"
    },
    {
      title:  "Group and school tours",
      mon:    "BY",
      day:    "CALL",
      when:   "Call 914-273-4510",
      where:  "Smith’s Tavern",
      desc:   "Scouts, clubs, senior groups and classes can book another day.",
      button: "Call us",
      link:   "tel:9142734510"
    }
  ],


  // ---------------------------------------------------------------
  // PHOTOS. Each name points to a photo file in the "photos" folder.
  // To swap a photo: upload the new file to the photos folder,
  // then change the file name here. Use real photos only.
  // ---------------------------------------------------------------
  photos: {
    // Home page, first scene: front of Smith’s Tavern.
    tavernFront: "photos/tavern-front.jpg",
    // Home page, third scene: side of the tavern.
    tavernSide:  "photos/tavern-side.jpg",
    // Home page, second scene and the wide strip below the note: the grounds.
    grounds:     "photos/grounds.jpg",
    // The 1798 Quaker Meeting House.
    meeting:     "photos/meeting-house.jpg",
    // The Brundage Blacksmith Shop.
    smithy:      "photos/blacksmith-shop.jpg",
    // The East Middle Patent Schoolhouse.
    school:      "photos/schoolhouse.jpg",
    // Home page, last scene: the bronze tavern tablet.
    tablet:      "photos/tavern-tablet.jpg",
    // The herb garden (Visit page).
    garden:      "photos/herb-garden.jpg",
    // An evening event in the tavern (Join & Give page).
    evening:     "photos/evening-event.jpg"
  },


  // ---------------------------------------------------------------
  // WHAT YOU’LL SEE (Visit page): one entry per building or place.
  // photo: a name from PHOTOS above, or a file like "photos/new-photo.jpg".
  // ---------------------------------------------------------------
  buildings: [
    {
      name:  "Smith’s Tavern",
      photo: "tavernFront",
      text:  "A militia headquarters during the Revolution, then a stagecoach stop, the town clerk’s office and the post office. Until the 1840s it was the only place in North Castle to vote. Upstairs are period rooms with a rope bed."
    },
    {
      name:  "1798 Quaker Meeting House",
      photo: "meeting",
      text:  "A plain, two-door meeting room of the kind North Castle’s Quakers gathered in for silent worship."
    },
    {
      name:  "Brundage Blacksmith Shop",
      photo: "smithy",
      text:  "The forge, anvil and tools a village smith used to shoe horses and mend everything from hinges to plows."
    },
    {
      name:  "East Middle Patent Schoolhouse",
      photo: "school",
      text:  "One room, one teacher and every grade together. Former students still come back to tell visitors what it was like."
    },
    {
      name:  "The herb garden",
      photo: "garden",
      text:  "Planted with the kitchen and medicinal herbs an eighteenth-century household depended on."
    }
  ],


  // ---------------------------------------------------------------
  // STORIES ("From the archive" on the home page; the History page
  // shows all but the first).
  // big:  the large word or year on the card.
  // tint: the card color: "t1" green, "t2" rose, "t3" sand, "t4" blue.
  // link: a name from LINKS above, or a full address.
  // ---------------------------------------------------------------
  stories: [
    {
      big:   "1797",
      tint:  "t2",
      title: "The tavern that ran the town",
      text:  "John Smith kept North Castle’s records for 32 years from the rooms where he served travelers.",
      link:  "wikipedia"
    },
    {
      big:   "1920s",
      tint:  "t1",
      title: "When Armonk had an airport",
      text:  "Crowds drove up to picnic and watch the small planes, on land that is now the business park.",
      link:  "https://youtu.be/CQ-4b4d3fZI"
    },
    {
      big:   "1965",
      tint:  "t4",
      title: "Before Byram Hills High",
      text:  "Until the high school opened, North Castle’s teenagers went to high school in Pleasantville.",
      link:  "newspapers"
    }
  ],


  // ---------------------------------------------------------------
  // RESEARCH (History page, Research tab).
  // ---------------------------------------------------------------
  research: [
    {
      title:  "Read the old newspapers",
      text:   "North Castle’s newspapers, digitized and searchable. A project of the Society and the North Castle Public Library.",
      button: "Open the newspapers",
      link:   "newspapers"
    },
    {
      title:  "North Castle History booklets",
      text:   "The Society’s journal since 1974: farms, schools, churches, the shoe trade and more, on the Town of North Castle website.",
      button: "Read the booklets",
      link:   "booklets"
    },
    {
      title:  "Historic maps",
      text:   "North Castle on old maps from the David Rumsey Map Collection.",
      button: "Browse the maps",
      link:   "maps"
    },
    {
      title:  "Library local history",
      text:   "The North Castle Public Library’s local history resources and indexes.",
      button: "Open the library page",
      link:   "library"
    }
  ],


  // ---------------------------------------------------------------
  // VIDEOS (History page, Video tab). Same fields as STORIES.
  // ---------------------------------------------------------------
  videos: [
    {
      big:   "▶",
      tint:  "t1",
      title: "The Five Landmarks of North Castle",
      text:  "Town Historian Dorrie Watson walks through the town’s landmarks.",
      link:  "https://youtu.be/dE5MXWJUqbA"
    },
    {
      big:   "▶",
      tint:  "t4",
      title: "Flying in a PT-19",
      text:  "The kind of plane that once flew from the Armonk airport, where the business park is now.",
      link:  "https://youtu.be/CQ-4b4d3fZI"
    }
  ],


  // ---------------------------------------------------------------
  // REVOLUTIONARY WAR (History page). Same fields as RESEARCH.
  // ---------------------------------------------------------------
  revolution: [
    {
      title:  "Follow the French",
      text:   "A free audio driving tour of the town’s Revolutionary War sites.",
      button: "Get the app",
      link:   "followTheFrench"
    },
    {
      title:  "Miller House, Washington’s Headquarters",
      text:   "The North White Plains farmhouse Washington used in 1776, cared for by the Friends of Miller House.",
      button: "Friends of Miller House",
      link:   "millerHouse"
    }
  ],


  // ---------------------------------------------------------------
  // VETERANS (History page). Same fields as RESEARCH.
  // ---------------------------------------------------------------
  veterans: [
    {
      title:  "Civil War",
      text:   "The roll of North Castle’s Civil War soldiers, from the North Castle Public Library.",
      button: "Open the list",
      link:   "civilWar"
    }
  ],


  // ---------------------------------------------------------------
  // MEMBERSHIP LEVELS (Join & Give page). Every button goes to the
  // "membership" link above. featured: true highlights one level;
  // use it on one level only, and false on the rest.
  // ---------------------------------------------------------------
  tiers: [
    {
      name:     "Individual",
      text:     "The newsletter, early notice of every event and a vote at the annual meeting.",
      button:   "Join",
      featured: false
    },
    {
      name:     "Family",
      text:     "Everything in Individual, for your whole household.",
      button:   "Join as a family",
      featured: true
    },
    {
      name:     "Patron",
      text:     "For members who want to do more for the buildings each year.",
      button:   "Join as a patron",
      featured: false
    },
    {
      name:     "Business",
      text:     "For North Castle businesses, with your name in the newsletter.",
      button:   "Join as a business",
      featured: false
    }
  ]

};
