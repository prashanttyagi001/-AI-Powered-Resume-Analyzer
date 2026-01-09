import express from "express";
const router = express.Router();

const trends = [
  {
    id: 1,
    title: "AI & Machine Learning",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*1BKrXvy1lJfFG94LmZw44A.png"
  },
  {
    id: 2,
    title: "Cloud Computing",
    image: "https://www.digifloor.com/wp-content/uploads/2017/04/cloud-computing.jpeg"
  },
  {
    id: 3,
    title: "Cyber Security",
    image: "https://www.csoonline.com/wp-content/uploads/2023/03/cyber_security.jpg"
  }
];

router.get("/", (req, res) => {
  res.json(trends);
});

export default router;
