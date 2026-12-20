export const exams=[
 {id:'python-master',title:'Python Programming Mastery',category:'Programming',subject:'Python',questions:40,duration:60,difficulty:'Intermediate',attempts:2,pass:40,start:'Today',end:'30 Sep 2026',price:0,description:'Assess Python fundamentals, OOP, collections, exceptions, modules and practical problem solving.',negative:.25,marks:100},
 {id:'web-pro',title:'Modern Web Development',category:'Web Development',subject:'React',questions:50,duration:75,difficulty:'Advanced',attempts:1,pass:50,start:'25 Sep 2026',end:'10 Oct 2026',price:299,description:'A practical assessment covering HTML, CSS, JavaScript, React and web architecture.',negative:.25,marks:100},
 {id:'aptitude',title:'Aptitude & Logical Reasoning',category:'Competitive Exams',subject:'Aptitude',questions:30,duration:45,difficulty:'Easy',attempts:3,pass:35,start:'Today',end:'05 Oct 2026',price:0,description:'Quantitative aptitude, verbal reasoning, sequences and analytical thinking.',negative:.25,marks:100},
 {id:'data-science',title:'Data Science Fundamentals',category:'Data Science',subject:'Data Science',questions:45,duration:60,difficulty:'Intermediate',attempts:2,pass:45,start:'01 Oct 2026',end:'20 Oct 2026',price:499,description:'Statistics, Python data analysis, visualization and introductory machine learning.',negative:.25,marks:100}
];
export const questions=[
 {id:1,type:'mcq',text:'Which keyword defines a function in Python?',options:['func','def','function','lambda'],answer:1,explain:'Python uses def to declare a function.',marks:2},
 {id:2,type:'mcq',text:'Which data structure stores unique unordered values?',options:['List','Tuple','Set','String'],answer:2,explain:'A set contains unique elements and is unordered.',marks:2},
 {id:3,type:'truefalse',text:'React components can be written as functions.',options:['True','False'],answer:0,explain:'Function components are a standard React pattern.',marks:2},
 {id:4,type:'multiple',text:'Which are JavaScript primitive types?',options:['String','Number','Object','Boolean'],answer:[0,1,3],explain:'String, Number and Boolean are primitive types.',marks:3},
 {id:5,type:'numerical',text:'How many bits are in one byte?',answer:'8',explain:'One byte contains 8 bits.',marks:2}
];
export const courses=[
 {id:1,title:'Complete Python Developer',instructor:'Aarav Shah',rating:4.8,students:'12.4K',duration:'18h',lessons:92,price:799,cat:'Python'},
 {id:2,title:'React & Modern Frontend',instructor:'Maya Patel',rating:4.9,students:'8.1K',duration:'22h',lessons:118,price:999,cat:'React'},
 {id:3,title:'Data Science Bootcamp',instructor:'Rohan Mehta',rating:4.7,students:'6.3K',duration:'31h',lessons:156,price:1299,cat:'Data Science'},
 {id:4,title:'SQL & Database Mastery',instructor:'Neel Joshi',rating:4.8,students:'5.2K',duration:'14h',lessons:74,price:599,cat:'Database'}
];
