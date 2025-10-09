import { useState } from "react";


function Card({ name, description }) {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <> 
      <h2>{name}</h2>
      <p>{description}</p>
      <button onClick={handleLike}>Like</button>
      <p>Likes: {likes}</p>
    </>
  );
}

export default Card;

//1) ինչ տարբերություն կա ReactDOM-ի և սովորական DOM-ի միջև,

// Սովորական DOM
// Ուղիղ աշխատում է բրաուզերի հետ՝ HTML-ի ծառային կառուցվածքի վրա։
// Յուրաքանչյուր փոփոխություն անմիջապես փոխում է էջը, ինչը կարող է դանդաղ լինել, 
// եթե շատ փոփոխություններ կան։

// ReactDOM
// ReactDOM-ը React-ի միջնակարգ շերտն է իրական DOM-ի և React կոմպոնենտների միջև։
// React օգտագործում է Virtual DOM հիշողության մեջ պահվող DOM-ի պատճեն։
// Փոփոխությունները նախ հաշվում են Virtual DOM-ում և միայն այն տարբերությունները փոխվում են իրական DOM-ում ինչը շատ արագ է։


// 2) React SPA-ի առավելությունները և թերությունները,
// Առավելություններ
// Արագություն օգտագործողի համար, Լավ UX, Կոդի կոմպոնենտայնություն, Virtual DOM, Հեշտ ինտեգրում API-ների հետ

// Թերություններ
// SEO խնդիրներ, Նախնական բեռնման մեծությունը, JS կախվածություն, Կոմպլեքսություն

//ինչ տարբերություն կա npm, npx, yarn, vite-ի միջև։
//  npm-Package management
// npx-Run packages առանց տեղադրելու
// Yarn-Փոխարինում npm-ին, արագ
// Vite-Build tool / Dev server