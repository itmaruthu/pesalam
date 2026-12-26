export const goods = [
  { name: "மாம்பழம்", icon: "🥭", target: 2, price: 15, request: "இரண்டு மாம்பழம் வேண்டும்." },
  { name: "தேங்காய்", icon: "🥥", target: 1, price: 20, request: "ஒரு தேங்காய் வேண்டும்." },
  { name: "வாழைப்பழம்", icon: "🍌", target: 3, price: 5, request: "மூன்று வாழைப்பழம் வேண்டும்." },
];
export function balance(cart: number[]) {
  return 100 - goods.reduce((sum,g,i) => sum + g.price * cart[i],0);
}
export function changeCart(cart: number[], i: number, amount: 1 | -1) {
  const next = cart.map((n,j) => i === j ? n + amount : n);
  return next[i] < 0 || balance(next) < 0 ? cart : next;
}
export function ready(cart: number[]) {
  return goods.every((g,i) => cart[i] === g.target);
}

export const recipe = [
  ["அரிசியை எடு.", "🍚", "Take rice"],
  ["தண்ணீர் ஊற்று.", "💧", "Pour water"],
  ["பால் சேர்.", "🥛", "Add milk"],
  ["வெல்லம் போடு.", "🟫", "Add jaggery"],
  ["நன்றாகக் கிளறு.", "🥄", "Stir well"],
];
export function cook(step: number, icon: string) {
  return recipe[step]?.[1] === icon ? step + 1 : step;
}

export const missions = [
  ["Ask for water", "எனக்குத் தண்ணீர் தர முடியுமா?", "Can I have water?"],
  ["Count five objects together", "ஒன்று, இரண்டு, மூன்று, நான்கு, ஐந்து", "One to five"],
  ["Ask about someone’s day", "இன்று எப்படி இருந்தது?", "How was today?"],
];
