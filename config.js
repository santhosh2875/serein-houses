// Everything you are likely to change lives in this one file.
//
// DEMO CONTENT: the brand, houses, sizes, prices, phone and email below are
// invented. Replace them before using this for a real business.
//
// Pictures (JPG, PNG or WebP) go in assets/houses, three per house, named
// after the house's "id":
//   <id>-1   the outside of the house (wide, 16:9): used large everywhere
//   <id>-2   a room inside (wide, 16:9)
//   <id>-3   one detail, such as a doorway or a window seat (upright, 4:5)
window.SEREIN = {
  brand: "SEREIN",
  line: "Private houses in the hills",
  email: "houses@example.com",
  phone: "+91 00000 00000",

  statement: "We place houses that were built slowly, in places that are hard to reach, with people who mean to keep them for a long time.",

  principles: [
    { title: "A private list", text: "Never more than ten houses, and none of them advertised." },
    { title: "Walked, not skimmed", text: "We have slept in every house we offer, in more than one season." },
    { title: "Kept, not flipped", text: "We ask every buyer how long they plan to stay. Most say decades." },
  ],

  houses: [
    {
      id: "deodar",
      name: "Deodar House",
      place: "Kotgarh, Himachal Pradesh",
      line: "Cedar and slate, in an apple orchard at the edge of old forest.",
      text: "Built over four years by a family of carpenters from the next valley. The frame is deodar cedar from fallen trees, the roof is local slate, and every window faces either the orchard or the snow line.",
      area: "4,200 sq ft",
      beds: 4,
      altitude: "2,100 m",
      price: "₹ 14 crore",
    },
    {
      id: "snowline",
      name: "Snowline House",
      place: "Gulmarg, Kashmir",
      line: "A steep-roofed house that is under snow for four months of the year.",
      text: "Designed around winter. A stone core holds the heat of two fireplaces, the roof sheds snow on its own, and a glazed gallery along the south side stays warm on the coldest days.",
      area: "5,600 sq ft",
      beds: 5,
      altitude: "2,650 m",
      price: "₹ 22 crore",
    },
    {
      id: "riverstone",
      name: "Riverstone House",
      place: "Tirthan Valley, Himachal Pradesh",
      line: "Dry stone walls and a slate roof, twenty steps above a trout river.",
      text: "The walls were laid without mortar from stone gathered on the river bank below. Inside it is lined in pale pine. You hear the water in every room.",
      area: "3,100 sq ft",
      beds: 3,
      altitude: "1,600 m",
      price: "₹ 9 crore",
    },
    {
      id: "cloud",
      name: "Cloud House",
      place: "Munnar, Kerala",
      line: "A long, low house on a tea slope that is often above the cloud.",
      text: "A single storey that follows the contour of the hill, with a deep veranda the whole length of it. On most mornings the valley below is full of cloud and the house sits clear in the sun.",
      area: "4,800 sq ft",
      beds: 4,
      altitude: "1,700 m",
      price: "₹ 12 crore",
    },
    {
      id: "oak",
      name: "Oak House",
      place: "Binsar, Uttarakhand",
      line: "A glass-fronted cabin in oak forest, looking at 300 km of Himalaya.",
      text: "Reached by a twenty-minute walk through a wildlife sanctuary; there is no road. The whole north wall is glass, and from the bed you can see Nanda Devi at sunrise.",
      area: "2,400 sq ft",
      beds: 2,
      altitude: "2,300 m",
      price: "₹ 7 crore",
    },
  ],

  steps: [
    { title: "A conversation", text: "We talk for an hour about how you live, before any house is mentioned." },
    { title: "Two nights", text: "You stay in the house, on your own, in whatever weather it happens to be." },
    { title: "A handover", text: "If it is right, the owners walk you round it themselves and hand you the keys." },
  ],
};
