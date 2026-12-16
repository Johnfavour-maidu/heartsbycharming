export function samples(originals){
  const names = "Ada Tunde Zara Emeka Kemi Musa Ijeoma David Aisha Femi Amaka Chidi Grace Bisi Uche Kunle Bola Esther".split(" ");
  const cities = ["Lagos", "Enugu", "Abuja", "Ibadan", "Uyo", "Kaduna"];
  const examples = {
    mentorship: ["Choosing a career", "Preparing for exams", "Public speaking", "Building confidence", "Study planning", "Finding scholarships"],
    volunteer: ["School outreach support", "Event photography", "Registration desk", "Social media", "Workshop logistics", "Reading club"],
    partner: ["Sponsor 40 school kits", "Offer a training venue", "Donate books", "Host a career day", "Provide internet access", "Sponsor transport"],
    mentor: ["Software engineer • Saturdays", "Teacher • weekly", "Nurse • fortnightly", "Writer • monthly", "Accountant • weekends", "Designer • weekly"],
    join: ["Teens in Focus", "Leadership skills", "Career guidance", "Community service", "Creative skills", "Education support"],
    story: ["I spoke at assembly for the first time.", "My mentor helped me plan my week.", "I started a book club.", "I applied for a scholarship.", "We organised a clean-up.", "I taught a friend to design flyers."],
    contact: ["When does registration close?", "Can our school host an outreach?", "Is the session online?", "How can parents help?", "Can I donate books?", "Where is the next workshop?"],
  };
  const formTypes=Object.keys(examples); const groups=[...formTypes,"newsletter","donations"];
  const amounts = [5000, 10000, 25000, 15000, 50000, 20000];
  const sections = groups.map((label, g) => {
    const type = formTypes[g];
    const rows = Array.from({ length: 12 }, (_, i) => {
      const id = g * 12 + i + 1;
      const city = cities[(i + g) % cities.length];
      const name = type === "partner" ? city + (i < 6 ? " Demo Academy" : " Demo Trust") : names[(id + g) % names.length] + " " + String.fromCharCode(65 + id % 26) + ".";
      const date=new Date(Date.now()-(i*5+g)*86400000).toISOString().slice(0,10);
      const status = type ? ["new", "in progress", "done"][i % 3] : label === "newsletter" ? "Subscribed" : ["success", "success", "Pending", "success", "Failed"][i % 5];
      const amount = amounts[i % amounts.length];
      const detail = type ? examples[type][i % 6] : label === "newsletter" ? ["Homepage", "Footer", "Event sign-up"][i % 3] : "₦" + amount.toLocaleString("en-NG") + " · DEMO-" + id;
      return { id, name, city, date, status, detail, amount };
    });
    return { label, rows };
  });
 const rows=sections.flatMap(({label,rows})=>rows.map(r=>({id:String(r.id),section:label,name:r.name,city:r.city,date:r.date,status:r.status,email:"demo"+r.id+"@example.com",notes:r.detail,...(label==="donations"?{amount:r.amount,reference:"DEMO-"+r.id}:{})})));
 const add=(section,id,name,status,extra)=>rows.push({section,id,name,status,...extra});
 const day=n=>new Date(Date.now()+n*86400000).toISOString().slice(0,10);
 for(let i=0;i<12;i++){
  add("participants","p"+i,names[i],"Approved",{kind:i<6?"Teen":"Mentor",city:cities[i%6],programme:"Teens in Focus",progress:i<6?"Goals agreed":"Orientation completed"});
  if(i<4)add("matches","m"+i,names[i]+" with "+names[i+6],"Active",{participant:"p"+i,mentor:"p"+(i+6),date:day(3+i),notes:"Review study goals together."});
  add("ledger","l"+i,["School supplies","Workshop transport","Community gift","Venue hire"][i%4],"Recorded",{kind:i%4===2?"Offline donation":"Expense",amount:[8000,12000,35000,6500][i%4],date:day(-i*4),programme:"Teens in Focus",reference:"D-"+i});
 }
 add("budgets","b1","Teens in Focus","Active",{amount:240000,notes:"Transport and materials"});
 ["School visit","Teens in Focus","Career workshop"].forEach((n,i)=>add("events","e"+i,n,i?"Published":"Draft",{venue:cities[i],date:day(i*10+4),body:"A morning of practical activities and mentoring."}));
 add("campaigns","c1","Your January workshop guide","Draft",{body:"Hello! Join our next career workshop and bring one question for a mentor."});
 add("articles","a1","A reading club in Uyo","Draft",{body:"Six students started a weekly book exchange after their mentoring session.",date:day(-2)});
 ["Editor","Coordinator","Finance","Communications"].forEach((role,i)=>add("accounts","s"+i,names[i],"Active",{role,email:"staff"+i+"@example.com"}));
 return [...rows,...originals];
}
