import misalPavImg from "@/assets/misal-pav.png";
import dahiMisalImg from "@/assets/dahi-misal.png";
import sabudanaVadaImg from "@/assets/sabudana-vada.png";
import pohaUpmaImg from "@/assets/poha-upma.png";
import choleBhatureImg from "@/assets/chole-bhature.png";
import meduVadaImg from "@/assets/medu-vada.png";
import masalaDosaImg from "@/assets/masala-dosa.png";
import dosaIdliImg from "@/assets/dosa-idli.png";
import pavBhajiImg from "@/assets/pav-bhaji.png";
import paneerMasalaImg from "@/assets/paneer-masala.png";
import pizzaImg from "@/assets/pizza.png";
import hakkaNoodlesImg from "@/assets/hakka-noodles.png";
import coldCoffeeImg from "@/assets/cold-coffee.png";
import signatureDishImg from "@/assets/signature-dish.jpg";

// Real Classy Castle restaurant food photos
const RESTAURANT_IMGS = {
  // Veg Triple Schezwan Fried Rice - triple fried rice combo plate
  tripleFriedRice: "/video/unnamed (2).webp",
  // Paneer Seekh Kebab / Veg Seekh Kebab - long seekh on black platter
  seekhKebab: "/video/unnamed (3).webp",
  // Veg Biryani / Hyderabadi Biryani - orange spiced rice
  biryani: "/video/unnamed (14).webp",
  // ClassyCastle Special Rice - special fried rice on black platter
  specialRice: "/video/unnamed (20).webp",
  // Kesar Falooda / Classy Castle Sp Falooda - tall layered falooda
  falooda: "/video/unnamed (26).webp",
  // Paneer Tikka Masala / Paneer Kadai - rich paneer curry
  paneerCurry: "/video/unnamed (27).webp",
  // Paneer Angara / Paneer Tikka Masala - paneer in spicy gravy with cheese
  paneerAngara: "/video/unnamed (32).webp",
  // Paneer Bhurji / Special Chinese Bhel - bhurji with cheese
  paneerBhurji: "/video/unnamed (36).webp",
  // Hara Bhara Kebab / Veg Seekh Kebab - green kebab patties
  haraBharaKebab: "/video/unnamed (38).webp",
  // Veg Manchurian Dry / Paneer Chilli Dry - spicy manchurian
  manchurianDry: "/video/unnamed (39).webp",
  // Classycastle Special Pav Bhaji / Cheese Pav Bhaji with pav
  specialPavBhaji: "/video/unnamed (40).webp",
  // Veg Sizzler / Paneer Tikka Sizzler - sizzler with fries and spinach
  sizzler: "/video/unnamed (43).webp",
  // Dal Tadka / Dal Fry - yellow dal with tempering
  dalTadka: "/video/unnamed (45).webp",
  // Cheese Corn Balls - fried balls on black platter
  cheeseCornBalls: "/video/unnamed (46).webp",
  // Veg Hakka Noodles / Schezwan Noodles
  hakkaNoodles: "/video/unnamed (47).webp",
  // Veg Singapore / Cheese Noodles with red sauce
  cheeseNoodles: "/video/unnamed (49).webp",
  // Palak Cheese Kebab - seekh-style spinach kebab with cheese
  palakKebab: "/video/unnamed (48).webp",
};

export interface MenuItem {
  name: string;
  price: string;
  category: string;
  desc?: string;
  tag?: string;
  img?: string;
}

export function getDishImage(dish: MenuItem): string {
  if (dish.img) return dish.img;
  const n = dish.name.toLowerCase();
  const c = dish.category.toLowerCase();

  // 1. Real Classy Castle Restaurant Photos (exact dish matches first)
  // Biryani & Rice
  if (n.includes("veg triple schezwan fried rice") || n.includes("triple schezwan"))
    return RESTAURANT_IMGS.tripleFriedRice;
  if (n.includes("classycastle special rice") || n.includes("classycastle special rice"))
    return RESTAURANT_IMGS.specialRice;
  if (n.includes("biryani") || n.includes("dum biryani") || n.includes("hyderabadi"))
    return RESTAURANT_IMGS.biryani;

  // Paneer Curries
  if (n.includes("paneer angara") || n.includes("paneer chingari") || n.includes("paneer kolhapuri") || n.includes("paneer handi") || n.includes("paneer lahori") || n.includes("paneer lababdar") || n.includes("paneer pasanda") || n.includes("paneer kaju"))
    return RESTAURANT_IMGS.paneerAngara;
  if (n.includes("paneer tikka masala") || n.includes("paneer kadai") || n.includes("shahi paneer") || n.includes("paneer butter") || n.includes("paneer bhurji"))
    return RESTAURANT_IMGS.paneerCurry;

  // Dal
  if (n.includes("dal fry") || n.includes("dal tadka") || n.includes("dal khichdi") || n.includes("dal palak") || n.includes("dal makhani") || n.includes("kolhapuri dal"))
    return RESTAURANT_IMGS.dalTadka;

  // Starters - Kebabs
  if (n.includes("hara bhara"))
    return RESTAURANT_IMGS.haraBharaKebab;
  if (n.includes("palak cheese kebab"))
    return RESTAURANT_IMGS.palakKebab;
  if (n.includes("paneer seekh") || n.includes("veg seekh") || n.includes("seekh kebab"))
    return RESTAURANT_IMGS.seekhKebab;
  if (n.includes("paneer reshmi") || n.includes("paneer banjara") || n.includes("paneer pahadi") || n.includes("paneer angara kebab"))
    return RESTAURANT_IMGS.seekhKebab;

  // Chinese Starters
  if (n.includes("veg manchurian dry") || n.includes("paneer chilli dry") || n.includes("paneer manchurian") || n.includes("gobi manchurian") || n.includes("veg chilli dry"))
    return RESTAURANT_IMGS.manchurianDry;
  if (n.includes("cheese corn balls"))
    return RESTAURANT_IMGS.cheeseCornBalls;

  // Noodles
  if (n.includes("schezwan noodles") || n.includes("singapore noodles") || n.includes("hong kong noodles") || n.includes("manchow noodles") || n.includes("chilli garlic noodles") || n.includes("burnt garlic noodles") || n.includes("basil noodles") || n.includes("pan-fried thai"))
    return RESTAURANT_IMGS.cheeseNoodles;
  if (n.includes("hakka noodles") || n.includes("veg hakka"))
    return RESTAURANT_IMGS.hakkaNoodles;

  // Pav Bhaji - Special
  if (n.includes("classycastle special pav bhaji") || n.includes("cheese pav bhaji") || n.includes("butter pav bhaji") || n.includes("paneer pav bhaji") || n.includes("mushroom pav bhaji") || n.includes("kolhapuri pav bhaji"))
    return RESTAURANT_IMGS.specialPavBhaji;

  // Sizzlers
  if (n.includes("sizzler"))
    return RESTAURANT_IMGS.sizzler;

  // Falooda & Desserts
  if (n.includes("falooda") || n.includes("kesar falooda") || n.includes("classy castle sp falooda") || n.includes("royal falooda") || n.includes("ice cream falooda"))
    return RESTAURANT_IMGS.falooda;

  // 2. Local AI Generated Dish Photos
  if (n.includes("dahi misal")) return dahiMisalImg;
  if (n.includes("misal")) return misalPavImg;
  if (n.includes("sabu") || n.includes("sabudana")) return sabudanaVadaImg;
  if (n.includes("poha") || n.includes("upma") || n.includes("sheera")) return pohaUpmaImg;
  if (n.includes("chole") || n.includes("bhatur")) return choleBhatureImg;
  if (n.includes("medhu") || n.includes("medu vada")) return meduVadaImg;
  if (n.includes("masala dosa") || n.includes("paper") || n.includes("mysore"))
    return masalaDosaImg;
  if (n.includes("idly") || n.includes("idli"))
    return "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop";
  if (n.includes("uthappam") || n.includes("uttapam"))
    return "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop";
  if (n.includes("dosa")) return dosaIdliImg;
  if (n.includes("pav bhaji") || (n.includes("bhaji") && !n.includes("puri bhaji"))) return RESTAURANT_IMGS.specialPavBhaji;
  if (n.includes("pizza")) return pizzaImg;
  if (n.includes("noodle") || n.includes("chowmein")) return RESTAURANT_IMGS.hakkaNoodles;
  if (n.includes("fried rice") || n.includes("triple rice"))
    return RESTAURANT_IMGS.tripleFriedRice;
  if (n.includes("manchurian") || (n.includes("chilli") && !n.includes("chilli garlic")))
    return RESTAURANT_IMGS.manchurianDry;
  if (n.includes("kadhai paneer"))
    return RESTAURANT_IMGS.paneerCurry;

  // 2. Snacks & Breakfast
  if (n.includes("puri bhaji"))
    return "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&auto=format&fit=crop";
  if (n.includes("cream roll"))
    return "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop";
  if (n.includes("pineapple sheera"))
    return "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=600&auto=format&fit=crop";
  if (n.includes("extra bhatura") || n.includes("extra pav") || n.includes("extra puri"))
    return choleBhatureImg;

  // 3. South Indian
  if (n.includes("vada"))
    return "https://images.unsplash.com/photo-1630383249896-483b843cace8?w=600&auto=format&fit=crop";
  if (n.includes("ghee podi") || n.includes("idly fry") || n.includes("butter idly"))
    return "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop";
  if (n.includes("sponge") || n.includes("rava dosa") || n.includes("rava masala") || n.includes("ghee roast"))
    return "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop";
  if (n.includes("bombay classic") || n.includes("classycastle special dosa"))
    return masalaDosaImg;

  // 4. Pav Bhaji & Sandwiches
  if (n.includes("masala pav") || n.includes("kolhapuri pav") || n.includes("khada pav") || n.includes("jain pav") || n.includes("mushroom pav") || n.includes("paneer pav") || n.includes("cheese pav") || n.includes("butter pav"))
    return pavBhajiImg;
  if (n.includes("sandwich"))
    return "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop";

  // 5. Sizzlers (already handled above with real photo)

  // 6. Starters & Soups
  if (n.includes("cream of tomato"))
    return "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=600&auto=format&fit=crop";
  if (n.includes("cream of mushroom") || n.includes("veg clear soup") || n.includes("lemon coriander") || n.includes("veg noodle soup"))
    return "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&auto=format&fit=crop";
  if (n.includes("manchow soup") || n.includes("hot & sour") || n.includes("tom yum") || n.includes("thai soup"))
    return "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop";
  if (n.includes("sweet corn soup"))
    return "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=600&auto=format&fit=crop";
  if (n.includes("soup"))
    return "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&auto=format&fit=crop";
  if (n.includes("french fries") || n.includes("peri peri"))
    return "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=600&auto=format&fit=crop";
  if (n.includes("cheese corn balls"))
    return "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&auto=format&fit=crop";
  if (n.includes("pakoda") || n.includes("kurkuri bhindi") || n.includes("paneer papdi"))
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop";
  if (n.includes("paneer tikka") || n.includes("paneer lasooni tikka") || n.includes("paneer reshmi") || n.includes("paneer angara kebab") || n.includes("paneer banjara") || n.includes("paneer pahadi") || n.includes("paneer seekh"))
    return "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&auto=format&fit=crop";
  if (n.includes("kebab") || n.includes("veg seekh") || n.includes("hara bhara") || n.includes("palak cheese kebab"))
    return "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&auto=format&fit=crop";
  if (n.includes("mushroom tikka") || n.includes("stuffed mushroom"))
    return "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&auto=format&fit=crop";
  if (n.includes("tandoori aloo"))
    return "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&auto=format&fit=crop";

  // 7. Chinese & Noodles
  if (n.includes("spring roll"))
    return "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=600&auto=format&fit=crop";
  if (n.includes("chinese bhel") || n.includes("american chopsuey"))
    return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop";
  if (n.includes("pasta") || n.includes("white sauce"))
    return "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&auto=format&fit=crop";
  if (n.includes("honey chilli potato") || n.includes("crispy chilli potato"))
    return "https://images.unsplash.com/photo-1630383249896-483b843cace8?w=600&auto=format&fit=crop";
  if (n.includes("veg 65") || n.includes("veg crispy") || n.includes("veg chilli") || n.includes("paneer chilli") || n.includes("paneer crispy") || n.includes("paneer 65") || n.includes("paneer salt") || n.includes("paneer bbq") || n.includes("chef special paneer") || n.includes("mushroom chilli") || n.includes("gobi manchurian") || n.includes("baby corn") || n.includes("veg hot pan") || n.includes("chinese veg platter"))
    return "https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=600&auto=format&fit=crop";
  if (n.includes("schezwan noodles") || n.includes("singapore noodles") || n.includes("hong kong noodles") || n.includes("burnt garlic noodles") || n.includes("chilli garlic noodles") || n.includes("basil noodles") || n.includes("manchow noodles") || n.includes("pan-fried thai"))
    return hakkaNoodlesImg;
  if (n.includes("schezwan fried rice") || n.includes("paneer fried rice") || n.includes("chilli garlic rice") || n.includes("burnt garlic rice") || n.includes("veg manchurian rice") || n.includes("classycastle special rice"))
    return "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop";

  // 8. Punjabi & Main Course
  if (n.includes("paneer tikka masala") || n.includes("paneer lababdar") || n.includes("paneer lahori") || n.includes("paneer kadai") || n.includes("paneer pasanda") || n.includes("paneer kaju") || n.includes("paneer chingari") || n.includes("paneer kolhapuri") || n.includes("paneer bhurji") || n.includes("paneer angara") || n.includes("paneer handi"))
    return paneerMasalaImg;
  if (n.includes("palak paneer") || n.includes("lasooni palak") || n.includes("methi matar") || n.includes("palak"))
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop";
  if (n.includes("dal makhani") || n.includes("chana masala"))
    return "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop";
  if (n.includes("dal fry") || n.includes("dal tadka") || n.includes("dal khichdi") || n.includes("dal palak") || n.includes("kolhapuri dal"))
    return "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop";
  if (n.includes("aloo jeera") || n.includes("dum aloo") || n.includes("bhindi masala") || n.includes("malai kofta") || n.includes("kaju masala") || n.includes("kaju curry") || n.includes("veg maratha") || n.includes("veg kadai") || n.includes("veg makhanwala") || n.includes("veg kolhapuri") || n.includes("mix veg") || n.includes("veg angara"))
    return "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&auto=format&fit=crop";
  if (n.includes("mushroom masala"))
    return "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&auto=format&fit=crop";

  // 9. Rice, Biryani & Breads
  if (n.includes("biryani") || n.includes("dum biryani"))
    return "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop";
  if (n.includes("pulao") || n.includes("kashmiri pulao"))
    return "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop";
  if (n.includes("steamed rice") || n.includes("jeera rice") || n.includes("lemon rice") || n.includes("curd rice"))
    return "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=600&auto=format&fit=crop";
  if (n.includes("naan") || n.includes("kulcha"))
    return "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=600&auto=format&fit=crop";
  if (n.includes("roti") || n.includes("chapati") || n.includes("fulka") || n.includes("missi roti") || n.includes("assorted roti"))
    return "https://images.unsplash.com/photo-1616299915952-04c803388e5f?w=600&auto=format&fit=crop";
  if (n.includes("paratha") || n.includes("laccha"))
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop";
  if (n.includes("raita"))
    return "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=600&auto=format&fit=crop";

  // 10. Thali & Combos
  if (n.includes("thali") || n.includes("kheer puri"))
    return "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=600&auto=format&fit=crop";
  if (n.includes("combo"))
    return "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop";

  // 11. Chaat
  if (n.includes("pani puri") || n.includes("ragda puri") || n.includes("aloo pani puri"))
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop";
  if (n.includes("dahi puri") || n.includes("dahi aloo"))
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop";
  if (n.includes("bhel") || n.includes("sev puri") || n.includes("bombey sev") || n.includes("masala puri"))
    return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop";
  if (n.includes("papdi") || n.includes("s. p. d. p") || n.includes("samosa chaat") || n.includes("kachori chaat") || n.includes("ragda patties") || n.includes("aloo tikki") || n.includes("chole tikki"))
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop";

  // 12. Coffee & Hot Beverages
  if (n.includes("cold coffee") || n.includes("thick cold coffee") || n.includes("cold coffee with ice cream"))
    return coldCoffeeImg;
  if (n.includes("cappuccino") || n.includes("black coffee") || n.includes("nescafe") || n.includes("hot chocolate"))
    return "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop";
  if (n.includes("lemon tea") || n.includes("green tea") || n.includes("turmeric milk") || n.includes("masala milk") || n.includes("classic indian tea"))
    return "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop";

  // 13. Mocktails & Juices
  if (n.includes("mojito"))
    return "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=600&auto=format&fit=crop";
  if (n.includes("blue lagoon"))
    return "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&auto=format&fit=crop";
  if (n.includes("fruit punch") || n.includes("classy castle special mocktail"))
    return "https://images.unsplash.com/photo-1587223962930-cb7f31384c19?w=600&auto=format&fit=crop";
  if (n.includes("mango juice"))
    return "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600&auto=format&fit=crop";
  if (n.includes("apple juice") || n.includes("apple milkshake"))
    return "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=600&auto=format&fit=crop";
  if (n.includes("mosambi") || n.includes("orange juice") || n.includes("pineapple juice") || n.includes("watermelon juice") || n.includes("ganga jamuna") || n.includes("mixed fruit juice"))
    return "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&auto=format&fit=crop";
  if (n.includes("milkshake"))
    return "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop";
  if (n.includes("mastani"))
    return "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop";
  if (n.includes("falooda"))
    return RESTAURANT_IMGS.falooda;

  // 14. Desserts & Ice Cream
  if (n.includes("kulfi"))
    return "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop";
  if (n.includes("ice cream") || n.includes("sundae") || n.includes("gadbad"))
    return "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop";
  if (n.includes("gulab jamun"))
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop";
  if (n.includes("fresh fruit") || n.includes("fruit salad") || n.includes("fruit plate"))
    return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop";

  // 15. Category Level Fallbacks
  if (c.includes("dosa") || c.includes("idly")) return dosaIdliImg;
  if (c.includes("paneer") || c.includes("sabzi") || c.includes("main course") || c.includes("curry"))
    return RESTAURANT_IMGS.paneerCurry;
  if (c.includes("chinese") || c.includes("noodles")) return RESTAURANT_IMGS.hakkaNoodles;
  if (c.includes("starter")) return RESTAURANT_IMGS.manchurianDry;
  if (c.includes("soup")) return "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&auto=format&fit=crop";
  if (c.includes("dessert")) return "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop";
  if (c.includes("coffee") || c.includes("beverage")) return coldCoffeeImg;
  if (c.includes("pizza") || c.includes("italian")) return pizzaImg;
  if (c.includes("mocktail") || c.includes("milkshake") || c.includes("mastani"))
    return "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop";
  if (c.includes("juice"))
    return "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&auto=format&fit=crop";
  if (c.includes("falooda") || c.includes("ice cream"))
    return RESTAURANT_IMGS.falooda;
  if (c.includes("chaat"))
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop";
  if (c.includes("biryani")) return RESTAURANT_IMGS.biryani;
  if (c.includes("pulao") || c.includes("rice")) return RESTAURANT_IMGS.tripleFriedRice;
  if (c.includes("naan") || c.includes("bread") || c.includes("roti") || c.includes("paratha") || c.includes("kulcha"))
    return "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=600&auto=format&fit=crop";
  if (c.includes("thali") || c.includes("combo")) return "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=600&auto=format&fit=crop";
  if (c.includes("raita")) return "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=600&auto=format&fit=crop";
  if (c.includes("dal")) return RESTAURANT_IMGS.dalTadka;
  if (c.includes("snacks") || c.includes("breakfast")) return misalPavImg;
  if (c.includes("sandwiches")) return "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop";
  if (c.includes("pav bhaji")) return RESTAURANT_IMGS.specialPavBhaji;
  if (c.includes("sizzler")) return RESTAURANT_IMGS.sizzler;

  return signatureDishImg;
}

export const FULL_MENU: Record<string, MenuItem[]> = {
  "Snacks & Breakfast": [
    { name: "Misal Pav", price: "₹100", category: "Snacks", tag: "Bestseller" },
    { name: "Dahi Misal Pav", price: "₹120", category: "Snacks" },
    { name: "Sabu Vada (3 Pc)", price: "₹100", category: "Snacks" },
    { name: "Sabu Khichdi", price: "₹70", category: "Snacks" },
    { name: "Pineapple Sheera", price: "₹70", category: "Snacks" },
    { name: "Upma", price: "₹40", category: "Snacks" },
    { name: "Poha", price: "₹30", category: "Snacks" },
    { name: "Puri Bhaji", price: "₹100", category: "Snacks", tag: "Popular" },
    { name: "Chole Bhature", price: "₹130", category: "Snacks", tag: "Bestseller" },
    { name: "Extra Bhatura", price: "₹60", category: "Snacks" },
    { name: "Extra Plain Pav", price: "₹10", category: "Snacks" },
    { name: "Extra Puri Plate", price: "₹60", category: "Snacks" },
    { name: "Cream Roll (1 Pc)", price: "₹15", category: "Snacks" },
  ],
  "South Indian & Dosa": [
    { name: "Idly Regular (2 Pc)", price: "₹50", category: "Idly - Vada" },
    { name: "Idly Regular (3 Pc)", price: "₹70", category: "Idly - Vada" },
    { name: "Ghee Idly (2 Pc)", price: "₹80", category: "Idly - Vada" },
    { name: "Ghee Podi Idly (2 Pc)", price: "₹120", category: "Idly - Vada", tag: "Trending" },
    { name: "Idly Vada (2 Pc Idly & 1 Pc Vada)", price: "₹100", category: "Idly - Vada" },
    { name: "Medhu Vada (2 Pc)", price: "₹70", category: "Idly - Vada" },
    { name: "Idly Fry", price: "₹80", category: "Idly - Vada" },
    { name: "Butter Idly", price: "₹80", category: "Idly - Vada" },
    { name: "Plain Uthappam", price: "₹100", category: "Uttappam" },
    { name: "Onion Uthappam", price: "₹110", category: "Uttappam" },
    { name: "Tomato Uthappam", price: "₹120", category: "Uttappam" },
    { name: "Onion Tomato Uthappam", price: "₹150", category: "Uttappam" },
    { name: "Masala Uthappam", price: "₹170", category: "Uttappam" },
    { name: "Masala Paneer Uthappam", price: "₹180", category: "Uttappam" },
    { name: "Special Uthappam", price: "₹200", category: "Uttappam", tag: "Chef Special" },
    { name: "Sada Dosa", price: "₹90", category: "Dosa" },
    { name: "Sada Dosa (Butter)", price: "₹100", category: "Dosa" },
    { name: "Sada Dosa (Cheese)", price: "₹100", category: "Dosa" },
    { name: "Mysore Sada Dosa", price: "₹110", category: "Dosa" },
    { name: "Masala Dosa", price: "₹110", category: "Dosa", tag: "Classic" },
    { name: "Masala Cut Dosa", price: "₹160", category: "Dosa" },
    { name: "Paneer Sada Dosa", price: "₹120", category: "Dosa" },
    { name: "Paneer Masala Dosa", price: "₹140", category: "Dosa" },
    { name: "Paper Plain Dosa", price: "₹140", category: "Dosa" },
    { name: "Paper Masala Dosa", price: "₹180", category: "Dosa" },
    { name: "Paper Podi Masala Dosa", price: "₹200", category: "Dosa" },
    { name: "Sponge Plain Dosa", price: "₹100", category: "Dosa" },
    { name: "Sponge Masala Dosa", price: "₹130", category: "Dosa" },
    { name: "Loni Sponge Masala Dosa", price: "₹140", category: "Dosa", tag: "Popular" },
    { name: "Mysore Masala Dosa", price: "₹140", category: "Dosa" },
    { name: "Podi Masala Dosa", price: "₹160", category: "Dosa" },
    { name: "Ghee Roast Masala Dosa", price: "₹170", category: "Dosa", tag: "Bestseller" },
    { name: "Rava Dosa", price: "₹140", category: "Dosa" },
    { name: "Rava Masala Dosa", price: "₹160", category: "Dosa" },
    { name: "Onion Rava Dosa", price: "₹140", category: "Dosa" },
    { name: "Onion Rava Masala Dosa", price: "₹170", category: "Dosa" },
    { name: "Bombay Classic Special Dosa", price: "₹170", category: "Dosa" },
    { name: "Classycastle Special Dosa", price: "₹180", category: "Dosa", tag: "Chef Special" },
  ],
  "Pav Bhaji & Sandwiches": [
    {
      name: "Classycastle Special Pav Bhaji",
      price: "₹200",
      category: "Pav Bhaji",
      tag: "Bestseller",
    },
    { name: "Pav Bhaji (Plain)", price: "₹170", category: "Pav Bhaji" },
    { name: "Butter Pav Bhaji", price: "₹190", category: "Pav Bhaji", tag: "Popular" },
    { name: "Cheese Pav Bhaji", price: "₹200", category: "Pav Bhaji" },
    { name: "Jain Pav Bhaji", price: "₹200", category: "Pav Bhaji" },
    { name: "Khada Pav Bhaji", price: "₹190", category: "Pav Bhaji" },
    { name: "Paneer Pav Bhaji", price: "₹220", category: "Pav Bhaji" },
    { name: "Mushroom Pav Bhaji", price: "₹200", category: "Pav Bhaji" },
    { name: "Kolhapuri Pav Bhaji", price: "₹200", category: "Pav Bhaji", tag: "Spicy" },
    { name: "Pav Bhaji (1 Kg)", price: "₹1200", category: "Pav Bhaji Bulk" },
    { name: "Masala Pav Jodi", price: "₹120", category: "Pav Bhaji" },
    { name: "Cheese Masala Pav Jodi", price: "₹160", category: "Pav Bhaji" },
    { name: "Veg Sandwich", price: "₹100", category: "Sandwiches" },
    { name: "Cheese Sandwich", price: "₹120", category: "Sandwiches" },
    { name: "Veg Cheese Sandwich", price: "₹140", category: "Sandwiches" },
    { name: "Butter & Jam Sandwich", price: "₹110", category: "Sandwiches" },
    { name: "Masala Sandwich", price: "₹120", category: "Sandwiches" },
    {
      name: "Cheese Corn Grilled Sandwich",
      price: "₹200",
      category: "Sandwiches",
      tag: "Bestseller",
    },
    { name: "Veg Grilled Sandwich", price: "₹140", category: "Sandwiches" },
    { name: "Veg Cheese Grilled Sandwich", price: "₹150", category: "Sandwiches" },
    { name: "Cheese Grilled Sandwich", price: "₹140", category: "Sandwiches" },
    { name: "Masala Grilled Sandwich", price: "₹140", category: "Sandwiches" },
    { name: "Corn & Cheese Sandwich", price: "₹160", category: "Sandwiches" },
    { name: "Club Sandwich", price: "₹170", category: "Sandwiches" },
    { name: "Special Grilled Sandwich", price: "₹200", category: "Sandwiches" },
    { name: "Paneer Grilled Sandwich", price: "₹180", category: "Sandwiches" },
    { name: "Cheese Chilly Grilled Sandwich", price: "₹170", category: "Sandwiches" },
  ],
  "Pizza & Sizzlers": [
    { name: "Veg Cheese Pizza", price: "₹170", category: "Pizza" },
    { name: "Cheese Corn Pizza", price: "₹180", category: "Pizza", tag: "Popular" },
    { name: "Cheese Pizza", price: "₹160", category: "Pizza" },
    { name: "Mushroom Pizza", price: "₹190", category: "Pizza" },
    { name: "Paneer Pizza", price: "₹190", category: "Pizza" },
    { name: "Special Pizza", price: "₹210", category: "Pizza", tag: "Chef Special" },
    { name: "Paneer Cheese Pizza", price: "₹190", category: "Pizza" },
    { name: "Paneer Tikka Sizzler", price: "₹600", category: "Sizzler", tag: "Trending" },
    { name: "Mushroom Tikka Sizzler", price: "₹550", category: "Sizzler" },
    { name: "Veg Sizzler", price: "₹500", category: "Sizzler" },
  ],
  "Starters & Soups": [
    { name: "Cream Of Mushroom Soup", price: "₹155", category: "Soups" },
    { name: "Cream Of Tomato Soup", price: "₹155", category: "Soups" },
    { name: "Lemon Coriander Soup", price: "₹145", category: "Soups" },
    { name: "Veg Clear Soup", price: "₹155", category: "Soups" },
    { name: "Veg Hot & Sour Soup", price: "₹155", category: "Soups" },
    { name: "Veg Manchow Soup", price: "₹155", category: "Soups", tag: "Popular" },
    { name: "Veg Noodle Soup", price: "₹125", category: "Soups" },
    { name: "Veg Red Thai Soup", price: "₹190", category: "Soups" },
    { name: "Veg Green Thai Soup", price: "₹210", category: "Soups" },
    { name: "Veg Sweet Corn Soup", price: "₹170", category: "Soups" },
    { name: "Veg Tom Yum Soup", price: "₹175", category: "Soups" },
    { name: "Onion Pakoda", price: "₹150", category: "Indian Starters" },
    { name: "Aloo Pakoda", price: "₹140", category: "Indian Starters" },
    { name: "Kurkuri Bhindi", price: "₹230", category: "Indian Starters", tag: "Crispy" },
    { name: "Paneer Papdi", price: "₹250", category: "Indian Starters" },
    { name: "Paneer Pakoda", price: "₹250", category: "Indian Starters" },
    { name: "Cheese Corn Balls", price: "₹250", category: "Indian Starters", tag: "Kids Favorite" },
    { name: "French Fries (H/F)", price: "₹120 / ₹160", category: "Indian Starters" },
    { name: "Peri Peri French Fries", price: "₹180", category: "Indian Starters" },
    { name: "Palak Cheese Kebab", price: "₹230", category: "Indian Starters" },
    { name: "Paneer Tikka", price: "₹300", category: "Tandoori Starters", tag: "Bestseller" },
    { name: "Paneer Lasooni Tikka", price: "₹310", category: "Tandoori Starters" },
    { name: "Stuffed Mushroom Tikka", price: "₹300", category: "Tandoori Starters" },
    { name: "Mushroom Tikka", price: "₹290", category: "Tandoori Starters" },
    { name: "Paneer Reshmi Kebab", price: "₹310", category: "Tandoori Starters" },
    { name: "Paneer Angara Kebab", price: "₹310", category: "Tandoori Starters", tag: "Spicy" },
    { name: "Paneer Banjara Kebab", price: "₹310", category: "Tandoori Starters" },
    { name: "Paneer Pahadi Kebab", price: "₹310", category: "Tandoori Starters" },
    { name: "Paneer Seekh Kebab", price: "₹310", category: "Tandoori Starters" },
    { name: "Veg Seekh Kebab", price: "₹290", category: "Tandoori Starters" },
    { name: "Tandoori Aloo", price: "₹250", category: "Tandoori Starters" },
    { name: "Hara Bhara Kebab", price: "₹280", category: "Tandoori Starters" },
  ],
  "Chinese & Noodles": [
    { name: "Veg 65", price: "₹290", category: "Chinese Starters" },
    { name: "Veg Crispy", price: "₹290", category: "Chinese Starters" },
    { name: "Veg Chilli Dry", price: "₹290", category: "Chinese Starters" },
    { name: "Veg Manchurian Dry", price: "₹290", category: "Chinese Starters", tag: "Popular" },
    { name: "Veg Hot Pan", price: "₹380", category: "Chinese Starters" },
    { name: "Paneer Chilli Dry", price: "₹310", category: "Chinese Starters", tag: "Bestseller" },
    { name: "Paneer Manchurian Dry", price: "₹310", category: "Chinese Starters" },
    { name: "Paneer Crispy", price: "₹310", category: "Chinese Starters" },
    { name: "Paneer 65", price: "₹310", category: "Chinese Starters" },
    { name: "Paneer Salt & Pepper", price: "₹310", category: "Chinese Starters" },
    { name: "Paneer BBQ Sauce", price: "₹330", category: "Chinese Starters" },
    {
      name: "Chef Special Paneer",
      price: "₹400",
      category: "Chinese Starters",
      tag: "Chef Special",
    },
    { name: "Mushroom Chilli", price: "₹300", category: "Chinese Starters" },
    { name: "Honey Chilli Potato", price: "₹310", category: "Chinese Starters" },
    { name: "Crispy Chilli Potato", price: "₹300", category: "Chinese Starters" },
    { name: "Baby Corn Chilli", price: "₹290", category: "Chinese Starters" },
    { name: "Gobi Manchurian", price: "₹270", category: "Chinese Starters" },
    { name: "Veg Spring Roll", price: "₹290", category: "Chinese Starters" },
    { name: "Chinese Bhel", price: "₹250", category: "Chinese Starters", tag: "Popular" },
    { name: "American Chopsuey", price: "₹290", category: "Chinese Starters" },
    {
      name: "Chinese Veg Platter",
      price: "₹450",
      category: "Chinese Starters",
      tag: "Grand Platter",
    },
    { name: "White Sauce Pasta", price: "₹310", category: "Pasta" },
    { name: "Veg Hakka Noodles", price: "₹260", category: "Noodles", tag: "Classic" },
    { name: "Veg Schezwan Noodles", price: "₹270", category: "Noodles" },
    { name: "Veg Singapore Noodles", price: "₹270", category: "Noodles" },
    { name: "Veg Hong Kong Noodles", price: "₹290", category: "Noodles" },
    { name: "Burnt Garlic Noodles", price: "₹270", category: "Noodles" },
    { name: "Chilli Garlic Noodles", price: "₹270", category: "Noodles" },
    { name: "Pan-Fried Thai Noodles", price: "₹320", category: "Noodles" },
    { name: "Basil Noodles", price: "₹300", category: "Noodles" },
    { name: "Manchow Noodles", price: "₹300", category: "Noodles" },
    { name: "Veg Fried Rice", price: "₹250", category: "Chinese Rice" },
    { name: "Schezwan Fried Rice", price: "₹280", category: "Chinese Rice" },
    { name: "Paneer Fried Rice", price: "₹280", category: "Chinese Rice" },
    { name: "Paneer Schezwan Fried Rice", price: "₹300", category: "Chinese Rice" },
    { name: "Chilli Garlic Rice", price: "₹270", category: "Chinese Rice" },
    { name: "Burnt Garlic Rice", price: "₹270", category: "Chinese Rice" },
    { name: "Veg Manchurian Rice", price: "₹260", category: "Chinese Rice" },
    {
      name: "ClassyCastle Special Rice",
      price: "₹350",
      category: "Chinese Rice",
      tag: "Chef Special",
    },
    {
      name: "Veg Triple Schezwan Fried Rice",
      price: "₹290",
      category: "Chinese Rice",
      tag: "Bestseller",
    },
  ],
  "Punjabi & Main Course": [
    { name: "Paneer Lahori", price: "₹350", category: "Paneer Specialties" },
    { name: "Paneer Lababdar", price: "₹350", category: "Paneer Specialties" },
    {
      name: "Paneer Tikka Masala",
      price: "₹350",
      category: "Paneer Specialties",
      tag: "Bestseller",
    },
    { name: "Paneer Kadai", price: "₹340", category: "Paneer Specialties" },
    { name: "Paneer Pasanda", price: "₹350", category: "Paneer Specialties" },
    { name: "Paneer Kaju Masala", price: "₹390", category: "Paneer Specialties" },
    {
      name: "Paneer Butter Masala (Sweet)",
      price: "₹350",
      category: "Paneer Specialties",
      tag: "Popular",
    },
    { name: "Paneer Chingari", price: "₹330", category: "Paneer Specialties", tag: "Spicy" },
    { name: "Paneer Kolhapuri", price: "₹320", category: "Paneer Specialties" },
    { name: "Palak Paneer", price: "₹320", category: "Paneer Specialties" },
    { name: "Paneer Bhurji", price: "₹350", category: "Paneer Specialties" },
    { name: "Paneer Angara", price: "₹390", category: "Paneer Specialties" },
    { name: "Paneer Handi", price: "₹350", category: "Paneer Specialties" },
    { name: "Shahi Paneer", price: "₹350", category: "Paneer Specialties" },
    { name: "Lasooni Palak", price: "₹290", category: "Veg Specialties" },
    { name: "Chana Masala", price: "₹280", category: "Veg Specialties" },
    { name: "Aloo Jeera", price: "₹270", category: "Veg Specialties" },
    { name: "Bhindi Masala", price: "₹280", category: "Veg Specialties" },
    { name: "Dum Aloo Punjabi", price: "₹290", category: "Veg Specialties" },
    { name: "Methi Matar Malai", price: "₹290", category: "Veg Specialties" },
    { name: "Mushroom Masala", price: "₹330", category: "Veg Specialties" },
    {
      name: "Malai Kofta (Sweet)",
      price: "₹350",
      category: "Veg Specialties",
      tag: "Sweet Classic",
    },
    { name: "Veg Maratha", price: "₹310", category: "Veg Specialties" },
    { name: "Veg Kadai", price: "₹300", category: "Veg Specialties" },
    { name: "Veg Makhanwala (Sweet)", price: "₹320", category: "Veg Specialties" },
    { name: "Veg Kolhapuri", price: "₹300", category: "Veg Specialties", tag: "Spicy" },
    { name: "Mix Veg", price: "₹300", category: "Veg Specialties" },
    { name: "Veg Angara", price: "₹320", category: "Veg Specialties" },
    { name: "Kaju Masala", price: "₹360", category: "Kaju Specialties", tag: "Rich" },
    { name: "Kaju Curry (Sweet)", price: "₹360", category: "Kaju Specialties" },
    { name: "Dal Fry", price: "₹210", category: "Dal Specialties" },
    { name: "Dal Tadka", price: "₹220", category: "Dal Specialties", tag: "Popular" },
    { name: "Dal Makhani", price: "₹240", category: "Dal Specialties", tag: "Bestseller" },
    { name: "Dal Khichdi", price: "₹230", category: "Dal Specialties" },
    { name: "Dal Tadka Khichdi", price: "₹240", category: "Dal Specialties" },
    { name: "Kolhapuri Dal Khichdi", price: "₹240", category: "Dal Specialties" },
    { name: "Dal Palak", price: "₹260", category: "Dal Specialties" },
  ],
  "Rice, Biryani & Breads": [
    { name: "Steamed Rice (H/F)", price: "₹120 / ₹170", category: "Rice" },
    { name: "Jeera Rice (H/F)", price: "₹130 / ₹180", category: "Rice", tag: "Popular" },
    { name: "Lemon Rice", price: "₹180", category: "Rice" },
    { name: "Curd Rice", price: "₹160", category: "Rice" },
    { name: "Curd Rice Tadka", price: "₹170", category: "Rice" },
    { name: "Veg Pulao", price: "₹230", category: "Pulao" },
    { name: "Paneer Peas Pulao", price: "₹270", category: "Pulao" },
    { name: "Paneer Cheese Pulao", price: "₹290", category: "Pulao" },
    { name: "Kashmiri Pulao", price: "₹250", category: "Pulao" },
    { name: "Veg Biryani", price: "₹280", category: "Biryani", tag: "Classic" },
    { name: "Hyderabadi Veg Biryani", price: "₹280", category: "Biryani" },
    { name: "Paneer Biryani", price: "₹300", category: "Biryani" },
    { name: "Paneer Tikka Biryani", price: "₹320", category: "Biryani" },
    { name: "Hyderabadi Paneer Biryani", price: "₹340", category: "Biryani" },
    { name: "Mushroom Biryani", price: "₹310", category: "Biryani" },
    {
      name: "ClassyCastle Shahi Veg Dum Biryani",
      price: "₹380",
      category: "Biryani",
      tag: "Chef Special",
    },
    { name: "Veg Biryani (1 Kg)", price: "₹1200", category: "Biryani Bulk" },
    { name: "Classycastle Shahi Veg Dum Biryani (1 Kg)", price: "₹1400", category: "Biryani Bulk" },
    { name: "Tandoori Roti (Plain / Butter)", price: "₹40 / ₹50", category: "Breads" },
    { name: "Missi Roti", price: "₹70", category: "Breads" },
    { name: "Plain Naan", price: "₹50", category: "Breads" },
    { name: "Butter Naan", price: "₹60", category: "Breads", tag: "Popular" },
    { name: "Cheese Naan", price: "₹120", category: "Breads" },
    { name: "Cheese Garlic Naan", price: "₹140", category: "Breads", tag: "Bestseller" },
    { name: "Butter Garlic Naan", price: "₹120", category: "Breads" },
    { name: "Cheese Chilli Garlic Naan", price: "₹150", category: "Breads" },
    { name: "Assorted Roti Basket", price: "₹400", category: "Breads" },
    { name: "Chapati (Plain / Butter)", price: "₹25 / ₹30", category: "Breads" },
    { name: "Fulka (Plain / Butter)", price: "₹25 / ₹30", category: "Breads" },
    { name: "Plain Kulcha", price: "₹50", category: "Parathas & Kulchas" },
    { name: "Butter Kulcha", price: "₹60", category: "Parathas & Kulchas" },
    { name: "Stuffed Aloo Kulcha", price: "₹140", category: "Parathas & Kulchas" },
    { name: "Paneer Kulcha", price: "₹150", category: "Parathas & Kulchas" },
    { name: "Stuffed Lasooni Kulcha", price: "₹250", category: "Parathas & Kulchas" },
    { name: "Laccha Paratha", price: "₹70", category: "Parathas & Kulchas" },
    { name: "Aloo Paratha", price: "₹150", category: "Parathas & Kulchas" },
    { name: "Mix Veg Paratha", price: "₹160", category: "Parathas & Kulchas" },
    { name: "Paneer Paratha", price: "₹180", category: "Parathas & Kulchas" },
    { name: "Boondi Raita", price: "₹110", category: "Raita" },
    { name: "Pineapple Raita", price: "₹130", category: "Raita" },
    { name: "Vegetable Raita", price: "₹120", category: "Raita" },
  ],
  "Thali & Combos": [
    {
      name: "Mini Thali",
      price: "₹170",
      category: "Thali",
      desc: "2 Bhaji, 2 Roti / 3 Chapati, Papad",
      tag: "Popular",
    },
    {
      name: "Veg Thali",
      price: "₹230",
      category: "Thali",
      desc: "2 Bhaji, 2 Roti / 3 Chapati, Dal, Rice, Sweet, Papad",
      tag: "Bestseller",
    },
    {
      name: "Special Kheer Puri Thali",
      price: "₹260",
      category: "Thali",
      desc: "2 Bhaji, 5 Puri, Dal, Rice, Kheer, Papad",
      tag: "Special",
    },
    {
      name: "Classycastle Deluxe Thali",
      price: "₹360",
      category: "Thali",
      desc: "Manchow Soup, 3 Pcs Manchurian, 2 Bhaji, Dal, Rice, 2 Roti / 1 Naan, Raita, Papad, Sweet",
      tag: "Grand Royal",
    },
    {
      name: "Chinese Combo 1",
      price: "₹390",
      category: "Combos",
      desc: "Hot & Sour Soup + Paneer Chilli (Dry) + Schezwan Fried Rice / Hakka Noodles + 1 Soft Drink",
    },
    {
      name: "Chinese Combo 2",
      price: "₹550",
      category: "Combos",
      desc: "Manchow Soup + Veg Manchurian Dry + Hakka Noodles + Fried Rice + 1 Soft Drink",
      tag: "Combo Feast",
    },
    {
      name: "Pav Bhaji Combo 1",
      price: "₹360",
      category: "Combos",
      desc: "1 Pav Bhaji + 1 Pav Jodi + Half Veg Pulav + 1 Soft Drink",
    },
    {
      name: "Pav Bhaji Combo 2",
      price: "₹580",
      category: "Combos",
      desc: "2 Pav Bhaji + 2 Pav Jodi + 1 Veg Pulav + 2 Soft Drink",
    },
    {
      name: "Sandwich Combo 1",
      price: "₹270",
      category: "Combos",
      desc: "Any 1 Sandwich + Small French Fries + 1 Soft Drink",
    },
    {
      name: "Sandwich Combo 2",
      price: "₹470",
      category: "Combos",
      desc: "Any 2 Sandwiches + Big French Fries + 2 Soft Drinks",
    },
  ],
  "Chaat, Coffee & Beverages": [
    { name: "Ragda Pani Puri", price: "₹40", category: "Chaat" },
    { name: "Aloo Pani Puri", price: "₹40", category: "Chaat" },
    { name: "Ragda Puri", price: "₹60", category: "Chaat" },
    { name: "Dahi Puri", price: "₹70", category: "Chaat", tag: "Popular" },
    { name: "Dahi Aloo Puri", price: "₹70", category: "Chaat" },
    { name: "Sev Puri", price: "₹60", category: "Chaat" },
    { name: "Cheese Sev Puri", price: "₹80", category: "Chaat" },
    { name: "Masala Puri", price: "₹50", category: "Chaat" },
    { name: "Bombey Sev Puri", price: "₹65", category: "Chaat" },
    { name: "S. P. D. P", price: "₹70", category: "Chaat", tag: "Bestseller" },
    { name: "Papdi Chaat", price: "₹70", category: "Chaat" },
    { name: "Cheese Papdi Chaat", price: "₹90", category: "Chaat" },
    { name: "Bhel Puri (Oli)", price: "₹60", category: "Chaat" },
    { name: "Sukha Bhel Puri", price: "₹55", category: "Chaat" },
    { name: "Dahi Bhel Puri", price: "₹70", category: "Chaat" },
    { name: "Cheese Bhel Puri", price: "₹80", category: "Chaat" },
    { name: "Kachori Chaat", price: "₹80", category: "Chaat" },
    { name: "Samosa Chaat", price: "₹80", category: "Chaat" },
    { name: "Cheese Chole Samosa Chaat", price: "₹90", category: "Chaat" },
    { name: "Ragda Patties", price: "₹70", category: "Chaat" },
    { name: "Cheese Ragda Patties", price: "₹90", category: "Chaat" },
    { name: "Aloo Tikki Chaat", price: "₹70", category: "Chaat" },
    { name: "Chole Tikki Chaat", price: "₹80", category: "Chaat" },
    { name: "Special Chinese Bhel", price: "₹130", category: "Chaat", tag: "Special" },
    { name: "Pani Puri Pack", price: "₹250", category: "Chaat Pack" },
    { name: "Cold Coffee", price: "₹110", category: "Coffee" },
    { name: "Thick Cold Coffee", price: "₹160", category: "Coffee", tag: "Bestseller" },
    { name: "Cold Coffee With Ice Cream", price: "₹180", category: "Coffee" },
    { name: "Hot Chocolate", price: "₹60", category: "Coffee" },
    { name: "Cappuccino Coffee", price: "₹80", category: "Coffee" },
    { name: "Classic Indian Tea (Rest)", price: "₹30", category: "Hot Beverages" },
    { name: "Lemon Tea", price: "₹30", category: "Hot Beverages" },
    { name: "Black Coffee", price: "₹55", category: "Hot Beverages" },
    { name: "Turmeric Milk", price: "₹35", category: "Hot Beverages" },
    { name: "Nescafe Coffee", price: "₹50", category: "Hot Beverages" },
    { name: "Masala Milk (full)", price: "₹50", category: "Hot Beverages" },
    { name: "Green Tea", price: "₹30", category: "Hot Beverages" },
  ],
  "Mocktails, Juices & Desserts": [
    { name: "Mojito", price: "₹140", category: "Mocktail", tag: "Refreshing" },
    { name: "Blue Lagoon", price: "₹190", category: "Mocktail" },
    { name: "Fruit Punch", price: "₹230", category: "Mocktail" },
    {
      name: "Classy Castle Special Mocktail",
      price: "₹250",
      category: "Mocktail",
      tag: "Chef Special",
    },
    { name: "Apple Juice", price: "₹130", category: "Juices" },
    { name: "Mango Juice", price: "₹130", category: "Juices" },
    { name: "Mosambi Juice (Sweet Lime)", price: "₹120", category: "Juices" },
    { name: "Pineapple Juice", price: "₹120", category: "Juices" },
    { name: "Watermelon Juice", price: "₹100", category: "Juices" },
    { name: "Orange Juice", price: "₹140", category: "Juices" },
    { name: "Ganga Jamuna Juice", price: "₹140", category: "Juices" },
    { name: "Mixed Fruit Juice", price: "₹150", category: "Juices" },
    { name: "Mango Juice (Devgad)", price: "₹150", category: "Juices" },
    { name: "Vanilla Milkshake", price: "₹130", category: "Milkshake" },
    { name: "Banana Milkshake", price: "₹140", category: "Milkshake" },
    { name: "Apple Milkshake", price: "₹160", category: "Milkshake" },
    { name: "Blueberry Blast Milkshake", price: "₹180", category: "Milkshake", tag: "Trending" },
    { name: "Chickoo Milkshake", price: "₹150", category: "Milkshake" },
    { name: "Chocolate Milkshake", price: "₹160", category: "Milkshake" },
    { name: "Sitaphal Milkshake", price: "₹160", category: "Milkshake" },
    { name: "Mango Milkshake", price: "₹180", category: "Milkshake" },
    { name: "Dry Fruit Delight Milkshake", price: "₹240", category: "Milkshake", tag: "Rich" },
    { name: "Dry Fruit Mastani", price: "₹260", category: "Mastani" },
    { name: "Mango Mastani", price: "₹220", category: "Mastani", tag: "Popular" },
    { name: "Kesar Falooda", price: "₹210", category: "Falooda" },
    { name: "Ice Cream Falooda", price: "₹190", category: "Falooda" },
    { name: "Classy Castle Sp Falooda", price: "₹220", category: "Falooda", tag: "Chef Special" },
    { name: "Royal Falooda", price: "₹180", category: "Falooda" },
    { name: "Ice Cream Kulfi", price: "₹40", category: "Ice Cream" },
    { name: "Ice Cream (H/F)", price: "₹70 / ₹140", category: "Ice Cream" },
    { name: "Fresh Fruit Plate", price: "₹150", category: "Dessert" },
    { name: "Fresh Fruit Salad With Ice Cream", price: "₹220", category: "Dessert" },
    { name: "Gadbad", price: "₹240", category: "Dessert", tag: "Popular" },
    { name: "Double Sundae", price: "₹200", category: "Dessert" },
    { name: "Triple Sundae", price: "₹250", category: "Dessert" },
    { name: "Gulab Jamun (2 Pc / 3 Pc)", price: "₹80 / ₹100", category: "Dessert" },
    {
      name: "Hot Gulab Jamun With Ice Cream",
      price: "₹140",
      category: "Dessert",
      tag: "Bestseller",
    },
  ],
};
