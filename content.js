/*
  WEDDING CARD CONTENT
  --------------------
  Everything guests see comes from this file, the images/ folder and the music/ folder.

  Easiest way to edit: open index.html#edit in Chrome or Edge on your computer,
  change things in the side panel, then press "Save to card folder".

  Or edit this file by hand:
  - Keep the quotes and commas. Use \n inside text for a line break.
  - Dates are YYYY-MM-DD, times are 24-hour HH:MM (Pakistan time, see settings).
  - To change a picture, put your photo in images/ and change its path below
    (or overwrite the existing file with the same name).
  - imageFocus (events): the spot in the photo kept above the event box,
    "left/right% up/down%". Easiest to set by clicking the photo in #edit.
  - To change the song, put an .mp3 in music/ and change music.file below.

  Personal links: add #to-Sarah-and-Family to the card's link and the message
  will start "Dear Sarah and Family,". Add --4 at the end (#to-Sarah-and-Family--4)
  to show "4 GUESTS INVITED" on every event.
*/
window.CARD = {
  "couple": {
    "groom": "Ahsan Waheed",
    "bride": "Laiba Gul Shehzad",
    "city": "Peshawar",
    "tagline": "Two hearts, one promise"
  },
  "opening": {
    "bismillah": "بسم الله الرحمن الرحيم",
    "translation": "In the name of God,\nthe most Gracious,\nthe most Merciful",
    "eyebrow": "With love",
    "lede": "We cannot wait to\ncelebrate with you."
  },
  "families": [
    {
      "side": "Groom's side",
      "parents": "Mr. & Mrs. Abdul Waheed (Late)",
      "members": [
        { "name": "Mr. & Mrs. Asad Waheed", "phone": "" },
        { "name": "Mr. & Mrs. Faisal Waheed", "phone": "" },
        { "name": "Mr. & Mrs. Jawad Nazir", "phone": "" },
      ]
    },
    {
      "side": "Bride's side",
      "parents": "Mr. & Mrs. Haji Nazir Ahmad \n Mr. & Mrs. Haji Abdullah Jan (Late)",
      "members": [
        { "name": "Mr. & Mrs. Shehzad Nazir", "phone": "" },        
        { "name": "Mr. & Mrs. Jawad Nazir", "phone": "" },        
        { "name": "Mr. & Mrs. Nawaz Nazir", "phone": "" },
        { "name": "M. Haris Shehzad", "phone": "" },
        { "name": "M. Aashir Shehzad", "phone": "" }
      ]
    }
  ],
  "message": {
    "greeting": "Dear Family & Friends,",
    "body": "Two families are about to become one, and it would not feel complete without the people who have loved us all our lives. Come for the Baraat, stay for the Walima, eat well, laugh loudly and pray with us."
  },
  "countdown": {
    "hint": "Scratch away the static to find the date"
  },
  "events": [
    {
      "name": "Baraat",
      "date": "2026-12-18",
      "time": "18:00",
      "timeText": "6:00 PM onwards",
      "venue": "Eden Marquee",
      "address": "Ring Road, Kabooter Chowk Pakha Ghulam, Peshawar, Pakistan",
      "mapLink": "https://maps.app.goo.gl/oEHX9hs92LfsRjvV6",
      "dressCode": "Traditional Dressing",
      "guests": "",
      "image": "images/baraat-photo.jpg",
      "imageFocus": "52% 33%"
    },
    {
      "name": "Walima",
      "date": "2026-12-20",
      "time": "18:00",
      "timeText": "6:00 PM onwards",
      "venue": "Noor Mahal Marquee",
      "address": "Ring Road, Kabooter Chowk Pakha Ghulam, Peshawar, Pakistan",
      "mapLink": "https://maps.app.goo.gl/TqakX4DdFsMDDJtR7",
      "dressCode": "Western Formal",
      "guests": "",
      "image": "images/walima-photo-2.jpg",
      "imageFocus": "54% 41%"
    }
  ],
  "reactions": [
    "Maa Shaa Allah!",
    "Subhan Allah!",
    "Wah!",
    "Mubarak!",
    "Mubarak Ho!",
    "Shaadi Mubarak!",
    "Kya baat hai!",
    "Allahumma Barik!",
    "Wah Wah!"
  ],
  "dressIntro": "Traditional Wear for Baraat and Western Formal for Walima. The details for each are below.",
  "faqs": [],
  "closing": {
    "line": "Thank you for watching,\nsee you there"
  },
  "images": {
    "opening": "images/opening.jpg",
    "openingVideo": "images/opening-video.mp4",
    "still": "images/still.jpg",
    "couple": "images/couple.jpg",
    "closing": "images/closing.jpg"
  },
  "music": {
    "file": "music/song.wav"
  },
  "settings": {
    "utcOffset": "+05:00",
    "timezone": "Asia/Karachi",
    "eventHours": 4
  }
};
