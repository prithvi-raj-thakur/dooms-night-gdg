/* =====================================================================
   CONFIG — edit this file. Everything on the page is driven from here.
   ===================================================================== */
export const CONFIG: any={
  start:'2026-12-14T00:00:00+05:30',      // event start (IST)
  unveil:'2026-12-13T00:00:00+05:30',     // problem statements go live
  registerUrl:'https://www.zynvosocial.com/events/78f6739f-9f10-4fc1-bd5a-1b4a987f1cad',
  googleFormUrl:'',                        // <- paste your Google Form link (submission)
  githubUrl:'https://github.com/',         // <- your GitHub org / submission repo
  heroVideo:'/videos/hero-seq-v2.mp4',
  // Problem statements: leave [] until 13 Dec. Fill as {title:'', desc:'', track:''}
  problems:[],
  problemSlots:12,                         // how many locked slots to show while unrevealed
  // Speakers: {name:'', role:'', img:''}. Placeholders are shown until real details exist.
  speakers:[],
  speakerSlots:5,
  // Mentors in the network. domains = areas they cover. PLACEHOLDER labels — edit freely.
  mentors:['Mentor 01','Mentor 02','Mentor 03','Mentor 04','Mentor 05','Mentor 06'],
  domains:['AI / ML','Web','Cloud','Mobile','Design','Security'],
  // JUDGING WEIGHTAGES — PLACEHOLDER VALUES. Replace with the official criteria (must sum to 100).
  evaluation:[
    {name:'Innovation',w:25,d:'How original and ambitious is the idea?'},
    {name:'Technical Execution',w:25,d:'Quality of the build, architecture and working demo.'},
    {name:'Impact',w:20,d:'Does it solve the problem for real people?'},
    {name:'Design & UX',w:15,d:'Clarity, polish and usability.'},
    {name:'Presentation',w:15,d:'How well the team tells the story.'}
  ],
  // JUDGES — {name:'', role:'', org:'', img:''}. Placeholders show until you fill this in.
  judges:[],
  judgeSlots:4,
  // PRIZES — PLACEHOLDER. Replace pool/rewards/perks with the official details.
  prizes:{pool:'TBA',tiers:[
    {rank:'01',title:'Winner',reward:'To be announced',perks:[]},
    {rank:'02',title:'First Runner-up',reward:'To be announced',perks:[]},
    {rank:'03',title:'Second Runner-up',reward:'To be announced',perks:[]}],
    extra:'Special track awards — to be announced'},
  // SPONSORS — add {name:'', logo:'path-or-url', url:''} to any tier. Empty slots show a placeholder.
  sponsors:{org:[{name:'GDG on Campus NSEC',logo:'/gdg-nsec-logo.png',url:''}],title:[],comm:[{name:'Sourcify',logo:'/partners/sourcify.png',url:'https://linktr.ee/SourcifyIN'},{name:'HackerRank Campus Crew - AEC',logo:'/partners/hackerrank-aec.png',url:'https://www.linkedin.com/company/hackerrank-campus-crew-aec10/',showName:true},{name:'GDGC RCCIIT',logo:'/partners/gdgc-rcciit.png',url:'https://www.linkedin.com/company/gdgc-rcciit/'},{name:'C0DE Developers Community',logo:'/partners/c0de.png',url:'https://www.linkedin.com/company/c0de-developers-community/'},{name:'CTRL+Z Community',logo:'/partners/ctrlz.png',url:'https://www.linkedin.com/company/ctrlz-community/'},{name:'GDSC TECB',logo:'/partners/gdsc-tecb.png',url:'https://www.linkedin.com/company/google-developer-group-tiem/'},{name:'Hack The Day',logo:'/partners/hack-the-day.png',url:'https://www.linkedin.com/company/hack-the-day/'},{name:'GDG on Campus KGEC',logo:'/partners/gdg-kgec.png',url:'https://www.linkedin.com/company/gdgockgec/'},{name:'Byte Brigade',logo:'/partners/byte-brigade.png',url:'https://www.instagram.com/bytebrigade2026/'},{name:'GDGC AEC',logo:'/partners/gdgc-aec.png',url:'https://www.linkedin.com/company/gdgcampusaec/'},{name:'GDSC BCREC',logo:'/partners/gdsc-bcrec.png',url:'https://www.linkedin.com/company/gdsc-bcrec/'}]},
  sponsorSlots:{org:1,title:3,comm:4},
  sponsorUrl:'',                           // <- link / mailto: for 'Become a Partner'
  archive:[
    {src:'/videos/char-doom.mp4',poster:'/videos/char-doom-poster.jpg'},
    {src:'/videos/char-gambit.mp4',poster:'/videos/char-gambit-poster.jpg'},
    {src:'/videos/char-cyclops.mp4',poster:'/videos/char-cyclops-poster.jpg'},
    {src:'/videos/char-mystique.mp4',poster:'/videos/char-mystique-poster.jpg'},
    {src:'/videos/char-namor.mp4',poster:'/videos/char-namor-poster.jpg'},
    {src:'/videos/char-blackpanther.mp4',poster:'/videos/char-blackpanther-poster.jpg'}
  ],
  chapters:[
    {t:'The Fall',d:'Systems fail. The lights go out. The old order does not survive the night.',img:'/story/panel-1.jpg'},
    {t:'The Silence',d:'Nothing left to ask permission from. Only a blank grid and a deadline.',img:'/story/panel-2.jpg'},
    {t:'The Storm',d:'Pressure builds. Crews form. Ideas collide.',img:'/story/panel-3.jpg'},
    {t:'The Reckoning',d:'Seven days. One shot. Build what matters.',img:'/story/panel-4.jpg'},
    {t:'The Spark',d:'One working prototype is enough to light the grid.',img:'/story/panel-5.jpg'},
    {t:'The Reset',d:'Ship it. The world is being rebuilt, and you are holding the tools.',img:'/story/panel-6.jpg'}
  ],
  // Timeline copy. Days without confirmed details show TBA.
  timeline:[
    {date:'13 DEC',lab:'Problem statements unveiled',img:'/videos/hero-poster-v2.jpg',d:'12 problem statements are declassified. Choose your mission.',key:1,st:'Pre-event'},
    {date:'14 DEC',lab:'Day 01 // Ignition',img:'/story/panel-1.jpg',d:'DOOMSNIGHT begins. Teams lock in and the build starts.',key:1,st:'Start'},
    {date:'15 DEC',lab:'Day 02 // Build',img:'/story/panel-2.jpg',d:'Speaker Session 1.'},
    {date:'16 DEC',lab:'Day 03 // Build',img:'/story/panel-3.jpg',d:'Speaker Session 2.'},
    {date:'17 DEC',lab:'Day 04 // Build',img:'/videos/char-cyclops-poster.jpg',d:'Speaker Session 3.'},
    {date:'18 DEC',lab:'Day 05 // Build & Submission',img:'/story/panel-5.jpg',d:'Final submission. Top 30 teams will be selected.'},
    {date:'19 DEC',lab:'Day 06 // Presentation',img:'/videos/char-gambit-poster.jpg',d:'Top 30 participants will present their projects.'},
    {date:'20 DEC',lab:'Day 07 // Results & Closing',img:'/videos/finale-poster.jpg',d:'12 p.m. — Results announcement and Closing ceremony.',key:1,st:'Finale'}
  ],
  // Submission requirements — edit to match the official rules.
  steps:[
    {t:'Pick your mission',d:'Choose one problem statement once they unlock on 13 Dec.'},
    {t:'Build with your crew',d:'Ship a working prototype between 14 and 20 Dec.'},
    {t:'Push to GitHub',d:'Public repository, clean README, commit history intact.'},
    {t:'File your report',d:'Submit the repository link through the Google Form.'}
  ],
  requirements:['Public GitHub repository','README with problem statement, approach and setup steps','Working demo or prototype','Team member names and contact details','Submitted through the official Google Form before the deadline'],
  faqs:[
    {q:'Who can participate?',a:'Both first-time AI/ML beginners and intermediate builders.'},
    {q:'Is there a separate track for beginners?',a:'Yes, a dedicated Beginners Track is included.'},
    {q:'What is the maximum team size?',a:'4 members.'},
    {q:'Is it offline or online?',a:'100% online across all 7 days.'},
    {q:'Do we get guidance if we get stuck?',a:'Yes, through 3 speaker sessions, a dedicated 2-hour live mentoring session, and ongoing mentor support.'},
    {q:'How does evaluation work?',a:'All submissions go through the 1st Screening on Friday, 18 Dec. The Top 30 teams qualify for the final live presentation (8-min demo + 2-min Q&A) on Saturday, 19 Dec.'}
  ]
};
