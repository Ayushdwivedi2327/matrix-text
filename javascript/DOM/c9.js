const reels = [
  {
    username: "astro_uncle",
    likes: 1024,
    isLiked: false,
    comments: 45,
    caption: "Exploring the stars tonight ✨",
    video: "/javascript/projects/reels/1.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/1.jpg",
    shareCount: 12,
    isFollowed: true,
  },
  {
    username: "foodie_queen",
    likes: 876,
    isLiked: true,
    comments: 33,
    caption: "Best pizza in town! 🍕",
    video: "/javascript/projects/reels/2.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/2.jpg",
    shareCount: 9,
    isFollowed: false,
  },
  {
    username: "tech_guru",
    likes: 540,
    isLiked: false,
    comments: 15,
    caption: "Check out this cool gadget! 🤖",
    video: "/javascript/projects/reels/3.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/3.jpg",
    shareCount: 5,
    isFollowed: true,
  },
  {
    username: "fitness_freak",
    likes: 1200,
    isLiked: true,
    comments: 60,
    caption: "Morning workout done! 💪",
    video: "/javascript/projects/reels/4.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/4.jpg",
    shareCount: 20,
    isFollowed: true,
  },
  {
    username: "travelbug_x",
    likes: 950,
    isLiked: false,
    comments: 40,
    caption: "Sunset at Bali 🌅",
    video: "/javascript/projects/reels/5.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/5.jpg",
    shareCount: 18,
    isFollowed: false,
  },
  {
    username: "musiclover",
    likes: 760,
    isLiked: true,
    comments: 25,
    caption: "This song hits different 🎶",
    video: "/javascript/projects/reels/6.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/6.jpg",
    shareCount: 8,
    isFollowed: true,
  },
  {
    username: "nature_snapper",
    likes: 1340,
    isLiked: false,
    comments: 55,
    caption: "Morning dew on leaves 🍃",
    video: "/javascript/projects/reels/7.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/7.jpg",
    shareCount: 14,
    isFollowed: true,
  },
  {
    username: "gamerzone",
    likes: 480,
    isLiked: true,
    comments: 10,
    caption: "Epic win in tonight's match 🎮",
    video: "/javascript/projects/reels/8.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/8.jpg",
    shareCount: 4,
    isFollowed: false,
  },
  {
    username: "fashionista",
    likes: 1120,
    isLiked: false,
    comments: 50,
    caption: "Street style vibes 👗",
    video: "/javascript/projects/reels/9.mp4",
    userProfile: "https://randomuser.me/api/portraits/women/9.jpg",
    shareCount: 11,
    isFollowed: true,
  },
  {
    username: "meme_master",
    likes: 2000,
    isLiked: true,
    comments: 100,
    caption: "When you realize it's Monday again 😂",
    video: "/javascript/projects/reels/10.mp4",
    userProfile: "https://randomuser.me/api/portraits/men/10.jpg",
    shareCount: 35,
    isFollowed: false,
  },
];

let allreels = document.querySelector(".allreels");
function addData() {
  let sum = "";
  reels.forEach(function (elem, idx) {
    sum =
      sum +
      ` <div class="reel">
  <video autoplay muted loop src="${elem.video}"></video>
  
  <div class="bottom">
  <div class="user">
  <img
  src="${elem.userProfile}"
  alt="user"/>
  <h4>${elem.username}</h4>
                <button id = ${idx} class = "follow">${
        elem.isFollowed ? "Unfollow" : "Follow"
      }</button>
              </div>
              <!-- Fashion style caption -->
              <h3>${elem.caption}</h3>
              </div>
              <div class="right">
              <div  class="like  icon">
              <h4 class="like">
              ${
                elem.isLiked
                  ? `<i id="${idx}" class="love ri-heart-3-fill"></i>`
                  : `<i id="${idx}" class="ri-heart-3-line"></i>`
              }
              </h4>
              
              <h6>${elem.likes}</h6>
              </div>
              <div class="comment  icon">
                    <h4 class="comment"><i class="ri-chat-ai-3-line"></i></i></h4>
                    <h6>${elem.comments}</h6>
                    </div>
                <div class="share icon">
                    <h4 class="share"><i class="ri-share-forward-line"></i></h4>
                    <h6>${elem.shareCount}</h6>
                </div>
               <div class="menu  icon">
                    <h4 class="menu"><i class="ri-more-2-fill"></i></h4>
                    <h6></h6>
                </div>
            </div>
          </div>`;
  });
  allreels.innerHTML = sum;
  // reels.forEach(function(elem,id){
  //   console.log(id,elem.isFollowed)
  // })
}
addData();
allreels.addEventListener("click", function (dets) {
  // if( reels[dets.target.id].isLiked === true)
  // {
  //   reels[dets.target.id].isLiked = false;
  //   reels[dets.target.id].likes--;
  // }
  // else{
  //   reels[dets.target.id].isLiked = true;
  //   reels[dets.target.id].likes++;
  // }
  if (dets.target.closest(".like")) {
    const id = dets.target.id;
    if (reels[id].isLiked) {
      reels[id].likes--;
      reels[id].isLiked = false;
    } else {
      reels[id].likes++;
      reels[id].isLiked = true;
    }
  }
  
  if (dets.target.closest(".follow")) {
    const id = dets.target.id;
    if(reels[id].isFollowed)
    {
      reels[id].isFollowed=false;
    }
    else{
      
      reels[id].isFollowed=true;
    }
  }

  // if (dets.target.closest(".share")) {
  //   console.log("Share clicked");
  // }
  // console.log(reels[dets.target.id].likes)
  addData();
});
