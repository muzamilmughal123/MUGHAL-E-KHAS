export const FILLINGS = [
  {
    key: 'shahi',
    name: 'Shahi Mix Nimko',
    short: 'Shahi Mix',
    desc: 'Golden sev, spiced peanuts & crunchy daal',
    addOn: 0,
    swatch: ['#E2A63B', '#9A5530', '#D8B24A'],
    pieces: [
      { type: 'sev', colors: ['#E2A63B', '#F0C35A', '#C98A2B'], weight: 4 },
      { type: 'peanut', colors: ['#9A5530', '#B86A3C'], weight: 2 },
      { type: 'round', colors: ['#D8B24A', '#C9A23A'], weight: 2 },
      { type: 'fleck', colors: ['#2F6B2F', '#A8321E'], weight: 1 },
    ],
  },
  {
    key: 'daal',
    name: 'Spicy Daal Moth',
    short: 'Daal Moth',
    desc: 'Fiery moth lentils with curry-leaf crunch',
    addOn: 0,
    swatch: ['#C9A23A', '#A8321E', '#8E6B22'],
    pieces: [
      { type: 'round', colors: ['#C9A23A', '#B8902F', '#D8B24A', '#8E6B22'], weight: 6 },
      { type: 'sev', colors: ['#D99A32'], weight: 1 },
      { type: 'fleck', colors: ['#A8321E', '#2F6B2F', '#C2451F'], weight: 2 },
    ],
  },
  {
    key: 'choco',
    name: 'Chocolate-Coated Dry Fruits',
    short: 'Choco Dry Fruits',
    desc: 'Dark & milk chocolate over almonds & cashews',
    addOn: 50,
    swatch: ['#3A2114', '#7B4A2C', '#E9D8B5'],
    pieces: [
      { type: 'almond', colors: ['#3A2114', '#2A170D', '#5A3420'], weight: 4 },
      { type: 'cashew', colors: ['#7B4A2C', '#6A3C22', '#E9D8B5'], weight: 3 },
    ],
  },
  {
    key: 'royal',
    name: 'Royal Sweet & Salty Mix',
    short: 'Sweet & Salty',
    desc: 'Nimko meets chocolate drops & honey nuts',
    addOn: 0,
    swatch: ['#E2A63B', '#3A2114', '#F3E3C0'],
    pieces: [
      { type: 'sev', colors: ['#E2A63B', '#F0C35A'], weight: 2 },
      { type: 'almond', colors: ['#3A2114', '#5A3420'], weight: 2 },
      { type: 'peanut', colors: ['#9A5530'], weight: 1 },
      { type: 'cashew', colors: ['#F3E3C0', '#E9D8B5'], weight: 2 },
      { type: 'round', colors: ['#D8B24A'], weight: 1 },
    ],
  },
]

export const getFilling = (key) => FILLINGS.find((f) => f.key === key) || FILLINGS[0]
