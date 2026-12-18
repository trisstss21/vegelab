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
 it("A4","Vietnamese Rice Wrap Roll",12.90,"V S C",check="Printed with both a vegan and an egg icon in the PDF"),
 it("A5","Wafu Tempeh Seaweed Roll",13.90,"D VO"),
 it("A6","Grill Vege & BBQ Tofu",15.80,"V C",check="Numbered A7 in the PDF (duplicate)"),
 it("A7","Caesar Salad",13.50,"E D"),
 it("A8","Quinoa & Pumpkin Salad",15.80,"V C"),
 it("A9","Nutty Salad",13.80,"E VO",note="Vegan with tofu"),
 it("A10","Protein Boost Salad",23.20,"V",note="Chickpeas, green peas, broccoli and grilled tofu",check="Price from the Oddle on-demand shop, 18 Dec 2026"),
])
cat("breakfast","Breakfast",[
 it("B1","Big Mama",18.50,"VO D E C"),
 it("B2","American Breakfast",16.50,"E VO"),
 it("B3","Plant Based Tuna Slider",9.90,"C"),
 it("B4","Egg Slider",9.50,"E",check="Egg tag added from the name"),
 it("B5","Vege Slider",7.50,""),
 it("B6","Multigrain Toast",5.50,"D E",note="Butter and kaya"),
 it("B7","Sourdough Ciabatta Toast",7.50,"D E C"),
],note="Breakfast dishes B1 to B5 are served from opening until 5:30pm.")
cat("sandwiches","Sandwiches",[
 it("S4","Plant-based Tuna Wholemeal",17.50,"D C"),
])
cat("pancakes","Pancakes",[
 it("C1","Banana Pancake",9.50,"E D"),
 it("C3","Old School Pancake",8.50,"E D"),
],note="Served from opening until 5:30pm.")
cat("steak","Plant-based Steak",[
 it("M1","Zero Chicken Steak",28.80,"D E C"),
 it("M2","Zero Fish Steak",28.80,"D"),
 it("M3","Tofish & Chip",18.80,"D"),
])
cat("pasta","Pasta",[
 it("P2","Creamy Tomato & Ham",19.50,"D C",note="Kid's favourite"),
 it("P3","Creamy Curry Pumpkin",17.80,"D S C"),
 it("P4","Pesto Mania",15.80,"E D"),
 it("P5","Tomato Bolognese",17.50,"D"),
 it("P6","Thai Pasta",14.80,"D S VO C",note="Spicy or non-spicy"),
 it("P7","Fungi Alfredo",17.80,"E D C",check="Dairy added from the description; no icon in the PDF"),
])
cat("rice","Rice",[
 it("R1","Pesto Rice",15.50,"D",check="Dairy added from the description; no icon in the PDF"),
 it("R2","Plant-Based Chicken Chop Chezzy Tomato Rice",15.50,"D E C"),
 it("R5","Double Fiery Platter",17.00,"E S VO C"),
 it("R7","Vegan Red Quinoa Rice, Peppery Batter VG Chicken",18.90,"V C"),
 it("R8","Nasi Padang",16.80,"S E"),
],note="Extras: white rice 1.50, quinoa rice 3.00.")
cat("burgers","Burgers",[
 it("E2","Vegan Crispy Tofu Burger",17.50,"V C"),
 it("E3","BLT Chicken Burger, Black Pepper Sauce",17.90,"D C",p2=21.00,l2="Vegan option",photo="E3"),
 it("E4","Deep Fish Burger",20.40,"D E",note="Plant-based breaded fish fillet, with fries",check="Price from the Oddle on-demand shop, 18 Dec 2026"),
 it("E5","Double Zesgter Burger",24.00,"D E",note="Two homemade plant-based patties, with fries",check="Price from the Oddle on-demand shop, 18 Dec 2026"),
])
cat("pizza","Pizza",[
 it("Z2","Lab Pizza, Spicy",26.50,"D S C",p2=32.50,l2="Vegan option",note="Homemade spice base"),
 it("Z3","Star Pizza",26.00,"D C",p2=32.00,l2="Vegan option",note="Tomato base"),
 it("Z4","Vegan Margherita",28.00,"V",note="Tomato base"),
],note="10 inch thin crust.")
cat("sides","Sides",[
 it("D2","Hash Brown (3 pcs)",11.00,"V"),
 it("D3","Crispy Beancurd (2 pcs)",9.00,"V"),
 it("D6","Lasagna",18.00,"D E C"),
 it("D7","Satay (6 pcs)",12.90,"V S C"),
 it("D8","US Potato Fries",9.90,""),
])
cat("desserts","Cakes & Desserts",[
 it("F1","Signature Cheesecake",9.80,"D E",photo="F1",note="Cheesecake slice",badge="(Most Sold Cake Every Month)"),
 it("F2","Salted Caramel Macadamia Cheesecake",11.20,"D E C",photo="F2",note="Cheesecake slice",badge="(Most Requested for Parties, Birthdays and Events)"),
 it("F5","Matcha Cheesecake",10.50,"D E C",photo="F5",note="Cheesecake slice"),
 it("F6","New York Cheesecake",11.00,"D",note="Eggless"),
 it("F12","Vegan Blackout Chocolate Cake",10.50,"V C",note="Vegan. Coated with 55% chocolate ganache"),
 it("F9","Vegan Double Chocolate Cake",11.00,"V",note="Vegan"),
 it("F7","Homestyle Carrot Cake",8.80,"D E",photo="F7"),
 it("F10","Chocolate Moist Cake",9.50,"D E C",note="67% dark chocolate",photo="F10",check="Confirm the dark chocolate cake photo is F10"),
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
cat("drinks","Healthy Drinks",[
 it("N1","Wild Kombucha",11.90,"",note="Cold"),
],kind="drink")
# Real Vegelab photographs (large). code -> (file, object-position)
REAL={"Z3":("star-pizza-2000","50% 50%"),"Z2":("lab-pizzas-2000","50% 50%"),"P3":("curry-pumpkin-pasta-2000","50% 50%"),
 "P6":("thai-pasta-2000","50% 50%"),"P4":("pesto-mania-2000","50% 50%"),"B2":("american-breakfast-2000","50% 50%"),
 "E3":("blt-burger-1800-v2","35% 50%"),"R8":("nasi-padang-1800","45% 50%"),"R2":("chezzy-rice-1800","55% 50%"),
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
# Burger cut-out with the current logo on the flag (home page category icon)
for c in cats:
    for i in c["items"]:
        if i["code"]=="E2": i["photo"]="/images/dishes/E2-v2.webp"
# Square branded photos for the menu and cake cards (with the Vegelab logo)
for c in cats:
    for i in c["items"]:
        if os.path.exists(f"public/images/menu/{i['code']}.webp"): i["card"]=f"/images/menu/{i['code']}.webp"
out={"currency":"RM","updated":"2021-09-15","source":"Owner's menu PDF dated 15 Sep 2021. Prices must be re-confirmed by the owner.","categories":cats}
json.dump(out,open("content/menu.json","w"),indent=1,ensure_ascii=False)
print(sum(len(c["items"]) for c in cats),"items;", sum(1 for c in cats for i in c["items"] if i.get("photo")),"photos")
