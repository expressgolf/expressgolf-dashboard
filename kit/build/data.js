// One object per week. The Monday assets are generated from `week`, the Tuesday assets from `results`.
// To produce next week's set, change these values (they mirror the FORMAT / WEEKLY WINNERS / STANDINGS tabs).
window.EG = {
  comp: "Express Cup",
  game: "Closest to the Pin",
  week: {
    n: 10, of: 26,
    day: "Monday 7 December",
    dayShort: "Mon 7 Dec",
    time: "3pm – 9pm",
    course: "Spanish Bay",
    courseFull: "Spanish Bay",
    hole: 16,
    yards: 139,
    photo: "img/w10_spanishbay16_inner.jpg",
    card: "img/w10_spanishbay16_inner.jpg",
    qr: "img/qr_week10.png",
    pin: [0.58, 0.45],
    prize: "Callaway Halloween Ball / Tour Authentic Ball",
    joinUrl: "https://api.toptracer.com/app/event?eventid=a33a6e6b-7e8f-41e8-9c19-7575f360b098"
  },
  prize: {
    weekly: "Weekly prize + a semi-final place",
    final: "Custom-fit irons worth up to £1,500"
  },
  points: [5, 4, 3, 2, 1],
  url: "expressgolf.co.uk/express-cup",
  results: {
    n: 9, course: "The Belfry", hole: 14, yards: 147, day: "Monday 30 November",
    entries: 19,
    prize: "Pro V1 Dozen / Titleist Players Glove",
    top5: ["HasaH", "DanHart91", "LC520", "Zainrehman1881", "Joebrown27"],
    standings: [
      ["1", "Phelpsy", 14, "W"],
      ["2", "KSmith95", 13, "W"],
      ["3", "Zainrehman1881", 12],
      ["4", "KawishK", 10, "W"],
      ["5", "DanHart91", 8],
      ["6", "DeeLowley", 8],
      ["7=", "BenKGolf", 5, "W"], ["7=", "Rob Templeton", 5, "W"], ["7=", "TIGERMOSES", 5, "W"], ["7=", "HasaH", 5, "W"],
      ["11", "gbartle", 5],
      ["12", "Jl9595", 5],
      ["13=", "JFewster", 4], ["13=", "JamieMangham", 4],
      ["15", "Bidipbip", 4],
      ["16", "AdeRob", 4],
      ["17=", "Pixiepad71", 3], ["17=", "Georgebest1", 3], ["17=", "Archie2006", 3], ["17=", "Gazaz18", 3], ["17=", "LC520", 3],
      ["22=", "Sparky666", 2], ["22=", "Aahil", 2], ["22=", "Joebrown27", 2],
      ["25=", "WillThornber", 1], ["25=", "Davelufc10", 1], ["25=", "MattyMorris1987", 1]
    ]
  }
};
