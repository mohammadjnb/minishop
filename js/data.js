const productss = [
  {
    id: "brasb",
    sticker: "popular",
    name: "Wireless Headphone",
    image: "../assets/picture/headphones.webp",
    price: 50,
    upTitle: "AUDIO",
    subTitle: "Rich Sound, all-day comfort",
    quantity: 0,
  },
  {
    id: "zkjyv",
    sticker: "new",
    name: "Everyday Sneakers",
    image: "../assets/picture/snekers.webp",
    price: 80,
    upTitle: "FOOT WEAR",
    subTitle: "Fresh steps, effortless style",
    quantity: 0,
  },
  {
    id: "czcqw",
    name: "Clasic Wriswatch",
    image: "../assets/picture/watch.webp",
    price: 120,
    upTitle: "ACCSESORIES",
    subTitle: "Timeless Looks For Everyday",
    quantity: 0,
  },
  {
    id: "qobuz",
    name: "Urban Backpack",
    image: "../assets/picture/images.webp",
    price: 35,
    upTitle: "LIFESTYLE",
    subTitle: "Made For Wherever You Go",
    quantity: 0,
  },
];

export const productsMoreDetail = [
  {
    id: "brasb",
    image1: "../assets/picture/headphones.webp",
    image2: "../assets/picture/headphones.webp",
    image3: "../assets/picture/headphones.webp",
  },
  {
    id: "zkjyv",
    image1: "../assets/picture/snekers.webp",
    image2: "../assets/picture/headphones.webp",
    image3: "../assets/picture/headphones.webp",
  },
  {
    id: "czcqw",
    image1: "../assets/picture/watch.webp",
    image2: "../assets/picture/headphones.webp",
    image3: "../assets/picture/headphones.webp",
  },
  {
    id: "qobuz",
    image1: "../assets/picture/images.webp",
    image2: "../assets/picture/headphones.webp",
    image3: "../assets/picture/headphones.webp",
  },
]

localStorage.setItem("productss", JSON.stringify(productss));