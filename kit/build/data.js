// One object per week. The Monday assets are generated from `week`, the Tuesday assets from `results`.
// To produce next week's set, change these values (they mirror the FORMAT / WEEKLY WINNERS / STANDINGS tabs).
window.EG = {
  comp: "Express Cup",
  game: "Closest to the Pin",
  week: {
    n: 12, of: 26,
    day: "Monday 21 December",
    dayShort: "Mon 21 Dec",
    time: "3pm – 9pm",
    course: "Royal Birkdale",
    courseFull: "Royal Birkdale",
    hole: 7,
    yards: 154,
    photo: "img/w12_birkdale7_inner.jpg",
    card: "img/w12_birkdale7_inner.jpg",
    qr: "img/qr_week12.png",
    pin: [0.44, 0.24],
    prize: "Adidas Elevated Pullover Hoodie",
    joinUrl: "https://api.toptracer.com/app/event?eventid=10304142-74ff-4e94-8267-db713fd2179c"
  },
  prize: {
    weekly: "Weekly prize + a semi-final place",
    final: "Custom-fit irons worth up to £1,500"
  },
  points: [5, 4, 3, 2, 1],
  url: "expressgolf.co.uk/express-cup",
  results: {
    n: 11, course: "Oakmont", hole: 13, yards: 170, day: "Monday 14 December",
    entries: 19,
    prize: "Ping Freddie Jumper",
    top5: ["HasaH", "DanHart91", "LC520", "Zainrehman1881", "Joebrown27"],
    standings: [
      ["1", "Zainrehman1881", 15],
      ["2", "Phelpsy", 14, "W"],
      ["3", "KSmith95", 13, "W"],
      ["4", "KawishK", 10, "W"],
      ["5", "Rob Templeton", 9, "W"],
      ["6", "DeeLowley", 9],
      ["7", "Gazaz18", 8, "W"],
      ["8", "DanHart91", 8],
      ["9", "AdeRob", 8],
      ["10", "Aahil", 7, "W"],
      ["11=", "BenKGolf", 5, "W"], ["11=", "TIGERMOSES", 5, "W"], ["11=", "HasaH", 5, "W"],
      ["14", "gbartle", 5],
      ["15", "Jl9595", 5],
      ["16=", "JFewster", 4], ["16=", "JamieMangham", 4],
      ["18", "Bidipbip", 4],
      ["19=", "Pixiepad71", 3], ["19=", "Georgebest1", 3], ["19=", "Archie2006", 3], ["19=", "LC520", 3], ["19=", "SkiptonChrisP", 3],
      ["24=", "Sparky666", 2], ["24=", "Joebrown27", 2], ["24=", "V23GDW", 2], ["24=", "Merlybird", 2],
      ["28=", "WillThornber", 1], ["28=", "Davelufc10", 1], ["28=", "MattyMorris1987", 1], ["28=", "Needham", 1]
    ]
  }
};
