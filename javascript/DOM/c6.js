// const { use } = require("react");

const users = [
  {
    fullName: "Ayush Dwivedi",
    image: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=600&h=600&fit=crop",
    profession: "Assistant Commander",
    description: "Passionate full-stack developer who loves building scalable web applications.",
    tags: ["JavaScript", "React", "Node.js"]
  },
//   image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=600&fit=crop"

  {
    fullName: "Riya Patel",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=600&fit=crop"
,
    profession: "UI/UX Designer",
    description: "Designs beautiful and intuitive user experiences with a strong focus on modern aesthetics.",
    tags: ["Figma", "UI", "Prototyping"]
  },
  {
    fullName: "Kunal Verma",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=600&fit=crop",
    profession: "Data Analyst",
    description: "Data enthusiast who turns raw data into meaningful business insights.",
    tags: ["Python", "SQL", "Power BI"]
  },
  {
    fullName: "Sneha Gupta",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&h=600&fit=crop",
    profession: "Digital Marketer",
    description: "Expert in SEO, social media strategy, and brand growth.",
    tags: ["SEO", "SEM", "Marketing"]
  },
  {
    fullName: "Vikram Singh",
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=600&h=600&fit=crop",
    profession: "Product Manager",
    description: "Leads cross-functional teams to build impactful products users love.",
    tags: ["Agile", "Leadership", "Product Strategy"]
  }
];

// console.log(arr)
let sum = ''
users.forEach(function(elem){

    sum = sum+`<div class="card">
        <img src="${elem.image}" alt="">
        <h3>${elem.fullName}</h3>
        <h4>${elem.profession}</h4>
        <p>${elem.description}</p>
    </div>`
    // console.log(elem.fullName)
});
let body = document.querySelector('body')
body.innerHTML=sum
// console.log(sum)
