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
  // Problem statements: 12 official challenges across 3 tiers
  problems:[
    {title:'AI-Based Mental Health Support',track:'Tier 1 · Earth 616',desc:'Mental health issues such as stress, anxiety, and emotional distress are increasingly common. Social stigma, lack of awareness, and limited access to support make early identification and assistance difficult.'},
    {title:'AI-Based Smart Crop Recommendation System',track:'Tier 1 · Earth 616',desc:'Farmers struggle to select suitable crops due to changing weather conditions, soil variations, geographical factors, and unpredictable market demand, leading to reduced productivity and financial losses.'},
    {title:'AI-Based Fake News Detector',track:'Tier 1 · Earth 616',desc:'The rapid spread of misinformation across digital platforms makes it difficult to distinguish authentic news from fabricated information, often leading to confusion and misleading public opinion.'},
    {title:'AI-Based Intruder Detector',track:'Tier 1 · Earth 616',desc:'Traditional surveillance systems rely heavily on human monitoring, making it difficult to identify suspicious activities among large volumes of footage and distinguish potential threats from normal activities.'},
    {title:'Prediction of System Failures',track:'Tier 2 · The Incursion',desc:'Machines and industrial infrastructure often exhibit warning signs before unexpected failures. Identifying these patterns in advance remains challenging, leading to costly downtime and operational disruptions.'},
    {title:'Prediction of Planetary Collisions',track:'Tier 2 · The Incursion',desc:'Understanding the outcomes of collisions between planetary bodies is a complex scientific challenge. Mass, velocity, distance, and physical properties make accurate prediction and simulation difficult.'},
    {title:'Satellite-Based Environmental Monitoring',track:'Tier 2 · The Incursion',desc:'Rapid urbanization, deforestation, and climate change are continuously transforming natural ecosystems. Monitoring these changes over large geographical areas using satellite data remains a major challenge.'},
    {title:'Used EV Battery Health & Range Estimator',track:'Tier 2 · The Incursion',desc:'Second-hand EV buyers struggle to determine actual battery condition and remaining range. Degradation from usage, charging habits, age, and climate makes dashboard range estimates unreliable.'},
    {title:'Autonomous Repo Bug-Auditor & Patch Agent',track:'Tier 3 · Doom’s Protocol',desc:'Identifying hidden bugs in unfamiliar codebases is time-consuming. Understanding root causes, reproducing errors, and ensuring fixes do not introduce new issues require extensive manual effort.'},
    {title:'Real-Time Prompt Injection & Jailbreak Firewall',track:'Tier 3 · Doom’s Protocol',desc:'Public-facing AI applications face growing risks from prompt injections, system-prompt extraction, and jailbreak attempts. Detecting malicious instructions while allowing legitimate queries remains a major challenge.'},
    {title:'Open-Source GitHub Issue Auto-Triage',track:'Tier 3 · Doom’s Protocol',desc:'Open-source maintainers struggle to manage large volumes of incoming GitHub issues. Manually categorizing bug reports, feature requests, docs issues, and determining priority delays resolution.'},
    {title:'Multimodal Misinformation & Deepfake Detection',track:'Tier 3 · Doom’s Protocol',desc:'The increasing use of AI-generated content and manipulated images, videos, and text has made identifying misinformation difficult. Verifying authenticity across multiple media formats remains a major challenge.'}
  ],
  problemSlots:12,                         // how many locked slots to show while unrevealed
  // Speakers: {name:'', role:'', img:'', url:''}. Placeholders are shown until real details exist.
  speakers:[
    {name:'Suryanshu Paul',role:'Speaker',img:'/speakers/suryanshu-paul.jpg',url:'https://www.linkedin.com/in/suryanshu-paul-2aa003253/'},
    {name:'Shivay Lamba',role:'Speaker',img:'/speakers/shivay-lamba.png',url:'https://www.linkedin.com/in/shivaylamba/'},
    {name:'Kathank Raithatha',role:'Speaker',img:'/speakers/kathank-raithatha.jpg',url:'https://www.linkedin.com/in/kathank'},
    {name:'Jay Thakkar',role:'Speaker · aka Jammy Thakkar',img:'/speakers/jay-thakkar.jpg',url:'https://www.linkedin.com/in/akajammythakkar/'}
  ],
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
  // JUDGES — {name:'', role:'', org:'', img:'', url:''}. Placeholders show until you fill this in.
  judges:[
    {name:'Soumyadeep Bhowmik',role:'Judge',org:'',img:'/judges/soumyadeep-bhowmik.jpg',url:'https://www.linkedin.com/in/soumyadeep-bhowmik-87b318317/'},
    {name:'Arpan Chowdhury',role:'Judge',org:'',img:'/judges/arpan-chowdhury.jpg',url:'https://www.linkedin.com/in/arpan-chowdhury-775294251/'},
    {name:'Abhay Nath',role:'Judge',org:'',img:'/judges/abhay-nath.jpg',url:'https://www.linkedin.com/in/abhaynath001/'},
    {name:'Souradip Pal',role:'Judge',org:'',img:'/judges/souradip-pal.jpg',url:'https://www.linkedin.com/in/souradip-pal-codes/'}
  ],
  judgeSlots:4,
  // PRIZES — PLACEHOLDER. Replace pool/rewards/perks with the official details.
  prizes:{pool:'TBA',tiers:[
    {rank:'01',title:'Winner',reward:'To be announced',perks:[]},
    {rank:'02',title:'First Runner-up',reward:'To be announced',perks:[]},
    {rank:'03',title:'Second Runner-up',reward:'To be announced',perks:[]}],
    extra:'Special track awards — to be announced'},
  // SPONSORS — add {name:'', logo:'path-or-url', url:''} to any tier. Empty slots show a placeholder.
  sponsors:{org:[{name:'GDG on Campus NSEC',logo:'/gdg-nsec-logo.png',url:''}],platform:[{name:'Zynvo',logo:'/partners/zynvo.png',url:'https://www.zynvosocial.com/',showName:true}],title:[],comm:[{name:'Sourcify',logo:'/partners/sourcify.png',url:'https://linktr.ee/SourcifyIN'},{name:'HackerRank Campus Crew - AEC',logo:'/partners/hackerrank-aec.png',url:'https://www.linkedin.com/company/hackerrank-campus-crew-aec10/',showName:true},{name:'GDGC RCCIIT',logo:'/partners/gdgc-rcciit.png',url:'https://www.linkedin.com/company/gdgc-rcciit/'},{name:'C0DE Developers Community',logo:'/partners/c0de.png',url:'https://www.linkedin.com/company/c0de-developers-community/'},{name:'CTRL+Z Community',logo:'/partners/ctrlz.png',url:'https://www.linkedin.com/company/ctrlz-community/'},{name:'GDSC TECB',logo:'/partners/gdsc-tecb.png',url:'https://www.linkedin.com/company/google-developer-group-tiem/'},{name:'Hack The Day',logo:'/partners/hack-the-day.png',url:'https://www.linkedin.com/company/hack-the-day/'},{name:'GDG on Campus KGEC',logo:'/partners/gdg-kgec.png',url:'https://www.linkedin.com/company/gdgockgec/'},{name:'Byte Brigade',logo:'/partners/byte-brigade.png',url:'https://www.instagram.com/bytebrigade2026/'},{name:'GDGC AEC',logo:'/partners/gdgc-aec.png',url:'https://www.linkedin.com/company/gdgcampusaec/'},{name:'GDSC BCREC',logo:'/partners/gdsc-bcrec.png',url:'https://www.linkedin.com/company/gdsc-bcrec/'},{name:'TINT ACM Student Chapter',logo:'/partners/tint-acm.png',url:'https://www.linkedin.com/company/tint-acm-student-chapter/'},{name:'GDG NiT',logo:'/partners/gdg-nit.png',url:'https://gdg.community.dev/gdg-on-campus-narula-institute-of-technology-agarpara-india/'},{name:'GDG on Campus AOT',logo:'/partners/gdg-aot.png',url:'https://www.linkedin.com/company/gdgocaot/'},{name:'GDG on Campus GCTC',logo:'/partners/gdgoc-gctc.png',url:'https://www.linkedin.com/company/gdgoc-gctc/'}]},
  sponsorSlots:{org:1,platform:1,title:3,comm:4},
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
    {date:'14 DEC',lab:'Day 01 // The Zeroth Hour',img:'/story/panel-1.jpg',d:'7:00 PM IST (Google Meet) — Welcome Session, Opening Ceremony & project briefing. Problem statements go live.',key:1,st:'Start'},
    {date:'15 DEC',lab:'Day 02 // Echoes of Doom Pt. 1',img:'/story/panel-2.jpg',d:'7:00 PM IST — Speaker Session 1. Learn core AI & ML concepts and carry them into your build.'},
    {date:'16 DEC',lab:'Day 03 // The Survival Guide',img:'/story/panel-3.jpg',d:'Evening — Speaker Session 2 & 2-hour live mentoring block to work through project blockers.'},
    {date:'17 DEC',lab:'Day 04 // Echoes of Doom Pt. 2',img:'/videos/char-cyclops-poster.jpg',d:'7:30 PM IST — Speaker Session 3. Practical guidance on turning your project into a focused demo.'},
    {date:'18 DEC',lab:'Day 05 // Submission & Screening',img:'/story/panel-5.jpg',d:'7:00–9:00 PM IST — Final GitHub submissions verified & 1st Screening. Top 30 teams qualify.'},
    {date:'19 DEC',lab:'Day 06 // The Last Stand',img:'/videos/char-gambit-poster.jpg',d:'Live Presentation (Google Meet) — Top 30 teams present their projects (8-min demo + 2-min Q&A).'},
    {date:'20 DEC',lab:'Day 07 // The End Game',img:'/videos/finale-poster.jpg',d:'12:00 PM IST — Results announcement and Closing ceremony.',key:1,st:'Finale'}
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
