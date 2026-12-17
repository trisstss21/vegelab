"""Generates content/menu.json from the owner's 15 Sep 2021 menu PDF.
Tag codes: V vegan, VO vegan option available, E egg, D dairy, S spicy, C chef's pick.
Run: python3 scripts/build_menu.py   (or edit content/menu.json directly)"""
import json, os
def T(s): return [x for x in s.split() if x]
def it(code,name,price,tags="",p2=None,l2=None,note=None,photo=None,check=None,badge=None):
    d={"code":code,"name":name,"price":price,"tags":T(tags)}
    if p2 is not None:
        d["price2"]=p2; d["price2Label"]=l2
        if l2=="Vegan option" and "VO" not in d["tags"]: d["tags"].append("VO")
    if note: d["note"]=note
    if photo: d["photo"]=photo
    if check: d["check"]=check
    if badge: d["badge"]=badge
    return d
cats=[]
def cat(id,name,items,note=None,kind="food",groups=None):
    c={"id":id,"name":name,"kind":kind,"items":items}
    if note: c["note"]=note
    cats.append(c)
cat("appetizers","Starters & Salads",[
 it("A1","Creamy Pumpkin Soup",8.90,"VO C"),
 it("A2","Creamy Mushroom Soup",8.90,"D C"),
 it("A3","Grill Vege & Nuts",15.80,"V"),
 it("A4","Vietnamese Rice Wrap Roll",12.90,"V S C",check="Printed with both a vegan and an egg icon in the PDF"),
 it("A5","Wafu Tempeh Seaweed Roll",13.90,"D VO"),
 it("A6","Grill Vege & BBQ Tofu",15.80,"V C",check="Numbered A7 in the PDF (duplicate)"),
 it("A7","Caesar Salad",13.50,"E D"),
 it("A8","Quinoa & Pumpkin Salad",15.80,"V C"),
 it("A9","Nutty Salad",13.80,"E VO",note="Vegan with tofu"),
])
cat("breakfast","Breakfast",[
 it("B1","Big Mama",18.50,"VO D E C"),
 it("B2","American Breakfast",16.50,"E VO"),
 it("B3","Plant Based Tuna Slider",9.90,"C"),
 it("B4","Egg Slider",9.50,"E",check="Egg tag added from the name"),
 it("B5","Vege Slider",7.50,""),
 it("B6","Multigrain Toast",5.50,"D E",note="Butter and kaya"),
 it("B7","Sourdough Ciabatta Toast",7.50,"D E C"),
 it("B8","Bagel Toast",7.50,""),
],note="Breakfast items B1 to B5 are served 10am to 5:30pm only.")
cat("sandwiches","Sandwiches",[
 it("S1","Vegan Omnimeat Baguette",23.90,"V C"),
 it("S2","Mighty Pillow Ciabatta",23.90,"D VO"),
 it("S3","Bagel Over Egg",22.90,"VO D E"),
 it("S4","Plant-based Tuna Wholemeal",17.50,"D C"),
])
cat("pancakes","Pancakes",[
 it("C1","Banana / Pumpkin Pancake",9.50,"E D"),
 it("C2","Papa's Pancake",8.90,"E D"),
 it("C3","Old School Pancake",8.50,"E D"),
])
cat("steak","Plant-based Steak",[
 it("M1","Zero Chicken Steak",28.80,"D C"),
 it("M2","Zero Fish Steak",28.80,"D"),
 it("M3","Tofish & Chip",18.80,"D"),
])
cat("pasta","Pasta",[
 it("P1","Meet & See Platter",24.50,"D VO C"),
 it("P2","Creamy Tomato & Ham",19.50,"D C",note="Kid's favourite"),
 it("P3","Creamy Curry Pumpkin",17.80,"D S C"),
 it("P4","Pesto Mania",15.80,"E D"),
 it("P5","Tomato Bolognese",17.50,"D"),
 it("P6","Thai Pasta",14.80,"D S VO C",note="Spicy or non-spicy"),
 it("P7","Fungi Alfredo",17.80,"E D C",check="Dairy added from the description; no icon in the PDF"),
 it("P8","Black Olive",15.50,"D",check="Dairy added from the description; no icon in the PDF"),
])
cat("rice","Rice",[
 it("R1","Pesto Rice",15.50,"D",check="Dairy added from the description; no icon in the PDF"),
 it("R2","Plant-Based Chicken Chop Chezzy Tomato Rice",15.50,"D C"),
 it("R3","Rice Tempeh Penyet",15.50,"E S C"),
 it("R4","Vegan Kabayaki Platter",20.50,"V C"),
 it("R5","Fiery Platter",17.00,"E S VO C"),
 it("R6","Nasi Mak",16.80,"E S C"),
 it("R7","Vegan Red Quinoa Rice, Peppery Batter VG Chicken",18.90,"V C"),
 it("R8","Nasi Padang",16.80,"S E"),
],note="Extras: white rice 1.50, kabayaki or quinoa rice 3.00, sambal 1.50.")
cat("burgers","Burgers",[
 it("E1","Mushroom & Egg Burger",15.50,"D E C",p2=18.00,l2="Vegan option"),
 it("E2","Vegan Crispy Tofu Burger",17.50,"V C"),
 it("E3","BLT Chicken Burger, Black Pepper Sauce",17.90,"D C",p2=21.00,l2="Vegan option",photo="E3"),
])
cat("pizza","Pizza",[
 it("Z1","Lab Pizza, Non-spicy",26.50,"D",p2=32.50,l2="Vegan option",note="Tomato base"),
 it("Z2","Lab Pizza, Spicy",26.50,"D S C",p2=32.50,l2="Vegan option",note="Homemade spice base"),
 it("Z3","Star Pizza",26.00,"D C",p2=32.00,l2="Vegan option",note="Tomato base"),
 it("Z4","Margherita",22.00,"D",p2=28.00,l2="Vegan option",note="Tomato base"),
],note="10 inch thin crust.")
cat("sides","Sides",[
 it("D1","Quiche",7.50,"D E",note="Mushroom & spinach, or tomato & zucchini"),
 it("D2","Hash Brown (3 pcs)",11.00,""),
 it("D3","Crispy Beancurd (2 pcs)",9.00,""),
 it("D4","Cranberry Scone",5.50,"D E"),
 it("D5","Mashed Potato",6.00,"D",note="Cooked with milk",check="Dairy added from the description; no icon in the PDF"),
 it("D6","Lasagna",18.00,"D E C"),
 it("D7","Satay (6 pcs)",12.90,"S C"),
 it("D8","US Potato Fries",9.90,""),
 it("D9","Farmer's Pie",11.90,"E D C"),
])
cat("desserts","Cakes & Desserts",[
 it("F1","Signature Cheesecake",9.80,"D E",photo="F1",note="Cheesecake slice",badge="(Most Sold Cake Every Month)"),
 it("F2","Salted Caramel Macadamia Cheesecake",11.20,"D E C",photo="F2",note="Cheesecake slice",badge="(Most Requested for Parties, Birthdays and Events)"),
 it("F3","Burnt Basque Cheesecake",11.00,"D E",photo="F3",note="Cheesecake slice"),
 it("F4","Earl Grey Cheesecake",10.50,"D E",note="Cheesecake slice"),
 it("F5","Matcha Cheesecake",10.50,"D E C",photo="F5",note="Cheesecake slice"),
 it("F6","New York Cheesecake",11.00,"D",note="Eggless"),
 it("F12","Blackout Chocolate Cake",10.50,"D C",note="Eggless. 67% dark chocolate"),
 it("F9","Vegan Double Chocolate Cake",11.00,"V",note="Vegan"),
 it("F13","Vegan Ice Cream",9.90,"V",note="Vegan"),
 it("F7","Homestyle Carrot Cake",8.80,"D E",photo="F7"),
 it("F8","Red Velvet Cake",8.80,"D E",photo="F8"),
 it("F10","Chocolate Moist Cake",9.50,"D E C",note="67% dark chocolate",photo="F10",check="Confirm the dark chocolate cake photo is F10"),
 it("F11","Pandan Coconut Cake",8.30,"D E"),
 it("F14","Assorted Muffin",6.00,"D E",note="Seasonal, in store"),
],note="Cakes are baked in-house. Wholecakes and party packs need 3 to 7 days pre-order.")
cat("coffee","Coffee & Cold Drinks",[
 it("G1","Espresso",4.90),
 it("G2","Cappuccino",9.00,"",p2=10.50,l2="Cold"),
 it("G3","Cafe Latte",9.50,"",p2=11.00,l2="Cold"),
 it("G4","Cafe Mocha (mug)",11.00,"",p2=12.00,l2="Cold"),
 it("G5","Americano",7.00,"",p2=7.50,l2="Cold"),
 it("G6","Affogato",8.00,"",note="Cold"),
 it("G7","Chocolate (mug)",11.50,"",p2=12.00,l2="Cold"),
 it("G8","Hot Milk",5.50),
 it("G9","Vegan Soy Milk",4.50,"V"),
 it("G10","Earl Grey Latte",7.50,"",p2=8.50,l2="Cold"),
 it("G11","Coke",4.80),
 it("G12","100 Plus",4.80),
 it("G13","Balsamic Soda",9.00),
 it("G14","Lime Mint Soda",8.90),
 it("G15","Maltz",10.50),
],kind="drink",note="Add-ons: fresh milk 50ml 1.50, single scoop ice cream 2.50, fresh cream 1.00.")
cat("smoothies","Smoothies",[
 it("K1","Avocado Coffee",12.00),it("K2","Avocado Milk",10.50),it("K3","Avocado Choc",11.00),
 it("K4","Mango Milk",11.00),it("K5","Banana Milk",7.00),
 it("K6","Strawberry Pinky",8.00,"",note="With fresh cream"),
],kind="drink")
cat("juices","Juices",[
 it("J1","Orange & Carrot",7.00,"",p2=9.00,l2="Large"),
 it("J2","Dragon Tomato",7.00,"",p2=9.00,l2="Large"),
 it("J3","Green Apple & Cucumber",6.90,"",p2=8.90,l2="Large"),
 it("J4","Fruit Punch Mix",7.90,"",p2=9.90,l2="Large"),
 it("J5","Watermelon Mint",7.00,"",p2=9.00,l2="Large"),
],kind="drink")
cat("tea","Tea",[
 it("T1","Japanese Rice Tea",5.00),it("T2","Pure Green Tea",5.00),it("T3","Flower Tea",5.50),
 it("T4","English Breakfast",5.00),it("T5","Earl Grey",5.00),
],kind="drink")
cat("nature","Go Nature",[
 it("N1","Kombucha",11.90,"",note="Cold"),
 it("N2","Lemongrass Ginger",6.90,"",p2=7.90,l2="Cold"),
 it("N3","Honey Lemon",6.90,"",p2=7.90,l2="Cold"),
 it("N4","Red Dates Ginger",6.90,"",p2=7.90,l2="Cold"),
 it("N5","Lemon Tea",5.50,"",p2=6.50,l2="Cold"),
 it("N6","Pandan Water",3.00,"",p2=4.00,l2="Cold"),
 it("N7","Chia Seed Lemon",7.50,"",p2=8.50,l2="Cold"),
 it("N8","Lemon Water",3.50),
 it("N9","Plain Water",1.00),
],kind="drink",note="Hot price shown first.")
# Real Vegelab photographs (large). code -> (file, object-position)
REAL={"Z3":("star-pizza-2000","50% 50%"),"Z2":("lab-pizzas-2000","50% 50%"),"P3":("curry-pumpkin-pasta-2000","50% 50%"),
 "P6":("thai-pasta-2000","50% 50%"),"P4":("pesto-mania-2000","50% 50%"),"B2":("american-breakfast-2000","50% 50%"),
 "E3":("blt-burger-1800","35% 50%"),"R8":("nasi-padang-1800","45% 50%"),"R2":("chezzy-rice-1800","55% 50%"),
 "D8":("fries-1800","50% 55%"),"D7":("satay-1800","35% 45%"),"A4":("rice-paper-rolls-1800","55% 50%"),
 "M3":("tofish-chips-1800","50% 50%"),"M1":("zero-chicken-steak-1800","50% 50%")}
for c in cats:
    for i in c["items"]:
        if i["code"] in REAL:
            f,pos=REAL[i["code"]]; i["img"]=f"/images/photos/{f}.webp"; i["focus"]=pos
# photo defaults
for c in cats:
    for i in c["items"]:
        if "photo" not in i:
            p=f"public/images/dishes/{i['code']}.webp"
            if os.path.exists(p): i["photo"]=f"/images/dishes/{i['code']}.webp"
        elif not i["photo"].startswith("/"):
            d="cakes" if i["code"].startswith("F") else "dishes"
            i["photo"]=f"/images/{d}/{i['photo']}.webp"
out={"currency":"RM","updated":"2021-09-15","source":"Owner's menu PDF dated 15 Sep 2021. Prices must be re-confirmed by the owner.","categories":cats}
json.dump(out,open("content/menu.json","w"),indent=1,ensure_ascii=False)
print(sum(len(c["items"]) for c in cats),"items;", sum(1 for c in cats for i in c["items"] if i.get("photo")),"photos")
