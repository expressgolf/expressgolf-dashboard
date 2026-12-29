// One object per week. The Monday assets are generated from `week`, the Tuesday assets from `results`.
// To produce next week's set, change these values (they mirror the FORMAT / WEEKLY WINNERS / STANDINGS tabs).
window.EG = {
  comp: "Express Cup",
  game: "Closest to the Pin",
  week: {
    n: 14, of: 26,
    day: "Monday 4 January",
    dayShort: "Mon 4 Jan",
    time: "3pm – 9pm",
    course: "Torrey Pines",
    courseFull: "Torrey Pines",
    hole: 3,
    yards: 104,
    photo: "img/w14_torrey3_inner.jpg",
    card: "img/w14_torrey3_inner.jpg",
    qr: "img/qr_week14.png",
    pin: [0.36, 0.49],
    prize: "TaylorMade TP5 Dozen / TP Glove",
    joinUrl: "https://api.toptracer.com/app/event?eventid=33a75fb4-8791-4857-ba33-d2f2e57ab7c7"
  },
  prize: {
    weekly: "Weekly prize + a semi-final place",
    final: "Custom-fit irons worth up to £1,500"
  },
  points: [5, 4, 3, 2, 1],
  url: "expressgolf.co.uk/express-cup",
  results: {
    n: 12, course: "Royal Birkdale", hole: 7, yards: 154, day: "Monday 21 December",
    entries: 36,
    prize: "Adidas Elevated Pullover Hoodie",
    top5: ["Merlybird", "SkiptonChrisP", "Joebrown27", "AdeRob", "Needham"],
    standings: [
      ["1", "Zainrehman1881", 15],
      ["2", "Phelpsy", 14, "W"],
      ["3", "KSmith95", 13, "W"],
      ["4", "KawishK", 10, "W"],
      ["5", "AdeRob", 10],
      ["6", "Rob Templeton", 9, "W"],
      ["7", "DeeLowley", 9],
      ["8", "Gazaz18", 8, "W"],
      ["9", "DanHart91", 8],
      ["10=", "Aahil", 7, "W"], ["10=", "Merlybird", 7, "W"],
      ["12", "SkiptonChrisP", 7],
      ["13=", "BenKGolf", 5, "W"], ["13=", "TIGERMOSES", 5, "W"], ["13=", "HasaH", 5, "W"],
      ["16", "gbartle", 5],
      ["17", "Joebrown27", 5],
      ["18", "Jl9595", 5],
      ["19=", "JFewster", 4], ["19=", "JamieMangham", 4],
      ["21", "Bidipbip", 4],
      ["22=", "Pixiepad71", 3], ["22=", "Georgebest1", 3], ["22=", "Archie2006", 3], ["22=", "LC520", 3],
      ["26=", "Sparky666", 2], ["26=", "V23GDW", 2], ["26=", "Needham", 2],
      ["29=", "WillThornber", 1], ["29=", "Davelufc10", 1], ["29=", "MattyMorris1987", 1]
    ]
  }
};
