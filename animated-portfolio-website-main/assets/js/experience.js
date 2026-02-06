AOS.init();

//  Work experience cards

const experiencecards = document.querySelector(".experience-cards");
const exp = [
  {
    title: "Cap Cut",
    cardImage: "assets/images/capcut-icon.svg",
    place: "Head",
    time: "(May,  - present)",
    desp: "<li> Worked for Monatge , Shorts Edits And All </li> <li>CapCut is a versatile, user-friendly, and free video editing app that makes creating professional-quality content accessible for beginners and experienced creators alike, offering AI-powered tools, templates, and multi-platform compatibility..</li>",
  },
  {
    title: "After Effect",
    cardImage: "assets/images/adobe-after-effects-icon.svg",
    place: "AFter Effect",
    time: "(Since Aug, 2022)",
    desp: "<li>Working on After effect Since 2022</li><li>All the Reel, Monatge, Motion Graphics Trend and Typography Reel /shorts  .</li>",
  },
  {
    title: "PHOTOSHOP",
    cardImage: "assets/images/adobe-photoshop-icon.svg",
    place: "PHOTOSHOP",
    time: "(SINCE19 - Jan, 20)",
    desp: "<li>Worked on the project “LTI (Learning Tools Interoperability) 2.0 standards Implementation for ekShiksha.</li><li>Designed a software that would help faculty to create a quiz using the questions from the database based on his/her choice of topics and he should be provided with various facilities and options to create a quiz of his choice.</li>",
  },
];

const showCards2 = () => {
  let output = "";
  exp.forEach(
    ({ title, cardImage, place, time, desp }) =>
    (output += `        
    <div class="col gaap" data-aos="fade-up" data-aos-easing="linear" data-aos-delay="100" data-aos-duration="400"> 
      <div class="card card1">
        <img src="${cardImage}" class="featured-image"/>
        <article class="card-body">
          <header>
            <div class="title">
              <h3>${title}</h3>
            </div>
            <p class="meta">
              <span class="pre-heading">${place}</span><br>
              <span class="author">${time}</span>
            </p>
            <ol>
              ${desp}
            </ol>
          </header>
        </article>
      </div>
    </div>
      `)
  );
  experiencecards.innerHTML = output;
};
document.addEventListener("DOMContentLoaded", showCards2);

// Volunteership Cards

const volunteership = document.querySelector(".volunteership");
const volunteershipcards = [
  {
    title: "ILLUSTRATOR",
    cardImage: "assets/images/adobe-illustrator-icon.svg",
    description:
      "work similar as photoshopand somewhere differently",
  },
  {
    title: "HTML",
    cardImage: "assets/images/experience-page/3.jpg",
    description:
      "Responsible for handling open source contributions for the project Awesome Developer Portfolio.",
  },
  {
    title: "PREMIERE PRO",
    cardImage: "assets/images/adobe-premiere-pro-icon.svg",
    description:
      "Mentoring for the projects Deep Pixel, Long Video , Documentary Edit",
  },
  
];

const showCards = () => {
  let output = "";
  volunteershipcards.forEach(
    ({ title, cardImage, description }) =>
    (output += `        
      <div class="card volunteerCard" data-aos="fade-down" data-aos-easing="linear" data-aos-delay="100" data-aos-duration="600" style="height: 550px;width:400px">
      
      <img src="${cardImage}" height="250" width="65" class="card-img" style="border-radius:10px">
      <div class="content">
          <h2 class="volunteerTitle">${title}</h2><br>
          <p class="copy">${description}</p></div>
      
      </div>
      `)
  );
  volunteership.innerHTML = output;
};
document.addEventListener("DOMContentLoaded", showCards);

// Hackathon Section



