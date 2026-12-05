export const navigation = [
  ["Properties", "#properties"], ["Buy", "#buy"], ["Sell", "#sell"], ["Rent", "#rent"],
  ["Neighbourhoods", "#neighbourhoods"], ["About", "#about"], ["Contact", "#contact"],
] as const;

export interface Property {
  name: string;
  place: string;
  price: number;
  kind: "Sale" | "Rent";
  type: "House" | "Condo" | "Townhouse";
  beds: number;
  baths: number;
  area: number;
  image: string;
  alt: string;
  description: string;
}

export const properties: Property[] = [
  {name:"The Ravine Residence",place:"Toronto, Ontario",kind:"Sale",type:"House",price:6480000,beds:5,baths:6,area:5800,image:"photo-1600607687939-ce8a6c25118c",alt:"A softly lit living space with natural wood and pale stone",description:"A quiet retreat set against Toronto’s ravine landscape, with generous rooms and a material palette drawn from nature."},
  {name:"The Point Grey House",place:"Vancouver, British Columbia",kind:"Sale",type:"House",price:7890000,beds:4,baths:5,area:4650,image:"photo-1613977257363-707ba9348227",alt:"Contemporary residence with glazed walls",description:"An expansive contemporary residence conceived around light, privacy and the Pacific horizon."},
  {name:"The Bridlewood Estate",place:"Oakville, Ontario",kind:"Sale",type:"House",price:5250000,beds:5,baths:5,area:5390,image:"photo-1600047509807-ba8f99d2cdde",alt:"A landscaped home with a broad front elevation",description:"A gracious family residence with established gardens and considered places to gather, minutes from the lake."},
  {name:"The Forest Pavilion",place:"North Vancouver, British Columbia",kind:"Sale",type:"House",price:4320000,beds:4,baths:4,area:3820,image:"photo-1600566753086-00f18fb6b3ea",alt:"A warm contemporary interior finished in timber and stone",description:"A North Shore retreat with tactile finishes and quiet living spaces shaped around a wooded setting."},
  {name:"The Harbour Suite",place:"Toronto, Ontario",kind:"Rent",type:"Condo",price:6800,beds:2,baths:2,area:1410,image:"photo-1600210492486-724fe5c67fb0",alt:"A contemporary living room in warm neutral tones",description:"A furnished waterfront suite with two bedrooms and room to entertain."},
  {name:"The Lakeshore Townhome",place:"Mississauga, Ontario",kind:"Rent",type:"Townhouse",price:5200,beds:3,baths:3,area:2150,image:"photo-1600566753190-17f0baa2a6c3",alt:"A contemporary timber and glass home",description:"An airy townhome with a private terrace near the waterfront in Port Credit."},
];

export const neighbourhoods = [
  {name:"Toronto",province:"Ontario",image:"photo-1517090504586-fde19ea6066f",alt:"Toronto’s skyline and the CN Tower"},
  {name:"Vancouver",province:"British Columbia",image:"photo-1559511260-66a68e8c3d31",alt:"Vancouver’s waterfront skyline"},
  {name:"North Vancouver",province:"British Columbia",image:"photo-1473448912268-2022ce9509d8",alt:"Tall evergreens in a coastal forest"},
  {name:"Oakville",province:"Ontario",image:"oakville-harbour",alt:"Boats and the waterfront at Oakville Harbour"},
];

export const services = [
  {id:"buy",title:"A more personal search",text:"We start with how you want to live, then look for the architecture, setting and details that make a home yours."},
  {id:"sell",title:"Considered marketing",text:"Architectural photography, thoughtful writing and a tailored launch give each home a clear point of view."},
  {id:"rent",title:"Access to exceptional homes",text:"Explore distinctive residences and discreet opportunities shaped around your timing and needs."},
  {id:"local",title:"Local perspective",text:"From Toronto ravines to the North Shore, we look closely at the character of each street and neighbourhood."},
];

export const testimonials = [
  {quote:"They understood what made the house special before we had found the words for it ourselves.", attribution:"Seller perspective · Toronto"},
  {quote:"We came for the architecture. Their knowledge of the neighbourhood made us feel we could build a life there.", attribution:"Buyer perspective · North Vancouver"},
  {quote:"Every detail felt considered, from the first conversation to the day we handed over the keys.", attribution:"Seller perspective · Oakville"},
];

export const formatNumber = new Intl.NumberFormat("en-CA");
