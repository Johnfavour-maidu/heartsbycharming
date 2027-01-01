export const groups={
  "Website":["pages","contactInfo","team","gallery","faq","blog","articles"],
  "Programmes":["programmes","events"],
  "People":["members","signups","participants","matches","join","mentorship","mentor","volunteer","partner"],
  "Money":["donations","ledger","budgets"],
  "Messages":["contact","story","newsletter","campaigns"],
  "Access":["accounts"]
};
export const titles={
  blog:"Blog posts",home:"Overview",pages:"Page content",contactInfo:"Contact & social links",team:"Team members",gallery:"Photo library",faq:"Questions & answers",articles:"News & stories",programmes:"Programmes",events:"Events",
  members:"Member accounts",signups:"Event sign-ups",participants:"Participants & mentors",matches:"Mentor matches",join:"Teen registrations",mentorship:"Mentorship requests",mentor:"Mentor applications",volunteer:"Volunteers",partner:"Partners",donations:"Online donations",ledger:"Income & expenses",budgets:"Programme budgets",contact:"Inbox",story:"Submitted stories",newsletter:"Subscribers",campaigns:"Email campaigns",accounts:"Staff accounts"
};
export const fields={
  blog:"name summary tag author date photo body",contactInfo:"email phone location whatsapp facebook tiktok",team:"name role photo bio why",gallery:"name photo album",faq:"name answer",articles:"name date body photo",
  programmes:"name tag photo summary body action link",events:"name date venue body link",
  participants:"name kind city programme progress",matches:"participant mentor date notes",ledger:"name kind amount date programme reference",budgets:"name amount notes",campaigns:"name body",accounts:"name email role password"
};
export const states={
  members:["applied","approved","active","inactive"],signups:["registered","confirmed","attended","cancelled"],
  participants:["Pending","Approved","Inactive"],matches:["Active","Completed","Paused"],ledger:["Recorded","Voided"],budgets:["Active","Closed"],campaigns:["Draft"],accounts:["Active","Disabled"],newsletter:["Subscribed","Unsubscribed"]
};
export const publishing=["team","gallery","faq","blog","articles","programmes","events"];
export function options(k){return states[k]||(publishing.includes(k)?["Draft","Published","Hidden"]:["new","in progress","done"])}
export const choices={accounts:["Editor","Coordinator","Finance","Communications"],participants:["Teen","Mentor"],ledger:["Expense","Offline donation","Other income"]};
export function totals(rows){
 const sum=a=>a.reduce((s,r)=>s+Number(r.amount||0),0);
 const posted=rows.filter(r=>r.section==="ledger"&&r.status==="Recorded");
 const online=sum(rows.filter(r=>r.section==="donations"&&r.status==="success"));
 const income=online+sum(posted.filter(r=>r.kind!=="Expense"));
 const expense=sum(posted.filter(r=>r.kind==="Expense"));
 return {online,income,expense,balance:income-expense};
}
