/* category-data.js */
const CATEGORY_DATA = {
  plumber: [
    { id:'pl-1', name:'Shree Plumbing Works', city:'Ahmedabad', rating:4.7, price:250, phone:'8866001122', about:'Experienced plumber for home repairs.', photos:[] },
    { id:'pl-2', name:'SuperFix Plumbers', city:'Surat', rating:4.4, price:200, phone:'8866002233', about:'Quick response & affordable rates.' },
    { id:'pl-3', name:'Metro Plumbing Service', city:'Vadodara', rating:4.8, price:350, phone:'8866003344', about:'Specialist in leak repair & piping.' },
    { id:'pl-4', name:'HouseCare Plumbers', city:'Rajkot', rating:4.5, price:300, phone:'8866004455', about:'Home cleaning + plumbing repair.' }
  ],
  electrician: [
    { id:'el-1', name:'A1 Electricians', city:'Ahmedabad', rating:4.6, price:300, phone:'9900112233', about:'Wiring, installation & repair.' },
    { id:'el-2', name:'PowerFix Experts', city:'Surat', rating:4.9, price:350, phone:'9900113344', about:'Fast & certified electricians.' },
    { id:'el-3', name:'Shakti Electricals', city:'Vadodara', rating:4.3, price:250, phone:'9900114455', about:'Residential & commercial work.' }
  ],
  "ac-repair": [
    { id:'ac-1', name:'CoolFix AC', city:'Ahmedabad', rating:4.8, price:900, phone:'9770011122', about:'AC servicing, gas refill, compressor repair.' },
    { id:'ac-2', name:'AirCare Technicians', city:'Surat', rating:4.6, price:850, phone:'9770012233', about:'Experienced in SMPS & split ACs.' }
  ],
  salon: [
    { id:'sa-1', name:'Glow Salon', city:'Ahmedabad', rating:4.8, price:500, phone:'9110011122', about:'Salon at home & salon services.' },
    { id:'sa-2', name:'StyleHub', city:'Surat', rating:4.4, price:400, phone:'9110012233', about:'Experienced hair stylists.' }
  ],
  "car-bike": [
    { id:'cb-1', name:'Speedy Motors', city:'Mumbai', rating:4.4, price:800, phone:'9000011122', about:'Two-wheeler & car repair.' }
  ],
  tutor: [
    { id:'tu-1', name:'TopTuitions', city:'Pune', rating:4.9, price:1200, phone:'9220011122', about:'Home & online coaching.' }
  ],
  medical: [
    { id:'md-1', name:'Medico Home Visit', city:'Ahmedabad', rating:4.7, price:700, phone:'9330011122', about:'Home doctor visits.' }
  ],
  event: [
    { id:'ev-1', name:'EventPro Services', city:'Ahmedabad', rating:4.5, price:5000, phone:'9440011122', about:'End-to-end event management.' }
  ],
  "home-clean": [
    { id:'hc-1', name:'HomeGlow Cleaners', city:'Ahmedabad', rating:4.5, price:500, phone:'9880011122', about:'Deep cleaning & sanitization.' }
  ]
};

/* allow category 'all' to show all providers flattened */
CATEGORY_DATA['all'] = Object.keys(CATEGORY_DATA).reduce((acc,k)=>{
  if(k==='all') return acc;
  return acc.concat(CATEGORY_DATA[k]);
},[]);
