import singapore1 from "@/assets/singapore/singapore1.webp";
import singapore2 from "@/assets/singapore/singapore2.webp";
import singapore3 from "@/assets/singapore/singapore3.webp";
import indonesia1 from "@/assets/indonesia/indonesia1.webp";
import indonesia2 from "@/assets/indonesia/indonesia2.webp";
import indonesia3 from "@/assets/indonesia/indonesia3.webp";
import us1 from "@/assets/us/us1.webp";
import us2 from "@/assets/us/us2.webp";
import us3 from "@/assets/us/us3.webp";
import korea1 from "@/assets/korea/korea1.webp";
import korea2 from "@/assets/korea/korea2.webp";
import korea3 from "@/assets/korea/korea3.webp";

export const eSIM = [
  {
    id: 1,
    image: singapore1.src,
    images: [singapore1.src, singapore2.src, singapore3.src],
    country: "Singapore",
    title: "eSIM Singapore",
    region: "Asia",
    type: "Instant",
    price: 69000,
  },
  {
    id: 2,
    image: indonesia1.src,
    images: [indonesia1.src, indonesia2.src, indonesia3.src],
    country: "Indonesia",
    title: "eSIM Indonesia",
    region: "Asia",
    type: "Topupable",
    price: 99000,
  },
  {
    id: 3,
    image: us1.src,
    images: [us1.src, us2.src, us3.src],
    country: "United States",
    title: "eSIM USA",
    region: "Amerika",
    type: "Instant",
    price: 129000,
  },
  {
    id: 4,
    image: korea1.src,
    images: [korea1.src, korea2.src, korea3.src],
    country: "South Korea",
    title: "eSIM South Korea",
    region: "Asia",
    type: "Topupable",
    price: 119000,
  },
];
