"""Rebuilds content/menu.json from the owner's price list.

  python3 scripts/menu_from_excel.py "Vegelab menu prices.xlsx"

The spreadsheet decides which items exist, their order, codes, prices and dietary labels.
Photos, notes and badges are carried over from the current menu.json by item name.
Do not commit the spreadsheet: it also holds Oddle and Grab pricing.
"""
import json, re, sys
from datetime import date
from openpyxl import load_workbook

OUT = "content/menu.json"
TAGS = {"Vegan": "V", "Dairy": "D", "Egg": "E", "Spicy": "S"}
# old website name -> spreadsheet name, where they differ
RENAMED = {
    "Big Mama": "Big Mama (English Classic)",
    "Multigrain Toast": "Multigrain Toast with Cream Cheese & Tomato",
    "Plant-Based Chicken Chop Cheezy Tomato Rice": "Cheesy Tomato Chicken Chop Rice",
    "Vegan Red Quinoa Rice, Peppery Batter VG Chicken": "Vegan Red Quinoa Rice with Peppery Chicken",
    "Double Zesgter Burger": "Double Zegster Burger",
    "Pandan Coconut Cake": "Onde-onde Cake",
    "Lemon Water": "Lemon Juice",
    "Grill Vege & BBQ Tofu": "Tofu Buddha Bowl",
    "Hash Brown (3 pcs)": "Hash Brown (1 pc)",
}
# Photos that no longer match the dish. Delete a line only if that photo is right again.
OUTDATED_PHOTOS = {
    "/images/menu/fungi-alfredo.webp", "/images/dishes/P7.webp",        # now just cheese and mushroom
    "/images/menu/multigrain-toast.webp", "/images/dishes/B6.webp",     # shows butter and kaya
    "/images/menu/hash-brown-3-pcs.webp",                               # shows 3 pieces, now sold as 1
}
# None removes an old note
NOTES = {
    "US Potato Fries": "Served with mustard mayo, which contains egg",
    "Multigrain Toast with Cream Cheese & Tomato": None,
    "Classic Pancake Platter": "3 pancakes, 1 hash brown, scrambled eggs, maple syrup and butter",
    "Mashed Potato": "1 scoop is about 113g",
}
# Sections whose "Your notes" column is written for customers. Elsewhere those notes are for the kitchen.
PUBLIC_NOTES = {"Lunch Set", "Better-2-Gather Set"}
CATEGORY_NOTES = {"Breakfast": "Breakfast dishes B1 to B4 and pancakes are served from opening until 5:30pm.", "Rice": None, "Coffee & Cold Drinks": None}
# Two sizes written into the name in the spreadsheet: name -> (website name, size)
SIZES = {"Mashed Potato (1 scoop, about 113g)": ("Mashed Potato", "1 scoop"), "Mashed Potato (3 scoops)": ("Mashed Potato", "3 scoops")}
DRINKS = {"Coffee & Cold Drinks", "Juices", "Tea", "Healthy Drinks"}
IDS = {"Starters & Salads": "appetizers", "Plant-based Steak": "steak", "Cakes & Desserts": "desserts", "Coffee & Cold Drinks": "coffee", "Healthy Drinks": "drinks"}

def main(path):
    ws = load_workbook(path, data_only=True).worksheets[0]
    rows = [[c.value for c in r[:9]] for r in ws.iter_rows(min_row=7) if r[2].value and r[5].value is not None]
    old = json.load(open(OUT))
    prev = {RENAMED.get(i["name"], i["name"]): i for c in old["categories"] for i in c["items"]}
    prevcat = {c["name"]: c for c in old["categories"]}
    cats = []
    for cat, code, name, opt, diet, price, _, _, sheet_note in rows:
        price = round(float(price), 2); name = name.strip(); code = str(code).strip()
        if not cats or cats[-1]["name"] != cat:
            cats.append({"id": IDS.get(cat, re.sub(r"[^a-z0-9]+", "-", cat.lower())), "name": cat, "kind": "drink" if cat in DRINKS else "food", "items": []})
        items = cats[-1]["items"]; last = items[-1] if items else None
        opt = (opt or "").strip()
        name, opt = SIZES.get(name, (name, opt))
        if last and code != last["code"] and code == last["code"] + "V":        # vegan version of the dish above
            last["tags"].append("VO"); last["veganCode"] = code
            if price != last["price"]: last.update(price2=price, price2Label="Vegan"); last["priceLabel"] = "Regular"
            continue
        if last and code == last["code"]:                                          # cold or large
            last.update(price2=price, price2Label=opt); last.setdefault("priceLabel", "Regular"); continue
        tags = [TAGS[t.strip()] for t in (diet or "").split(",") if t.strip()]
        assert ("V" in tags) == code.endswith("V"), f"{code} {name}: code and Vegan label disagree"
        item = {"code": code, "name": name, "price": price, "tags": tags}
        if opt == "Hot" or "scoop" in opt or (opt == "Regular" and cat in DRINKS): item["priceLabel"] = opt
        p = prev.get(name, {})
        if "C" in p.get("tags", []): item["tags"].append("C")
        for k in ("note", "badge", "card", "img", "focus", "photo"):
            if p.get(k) and p[k] not in OUTDATED_PHOTOS: item[k] = p[k]
        if cat in PUBLIC_NOTES and sheet_note: item["note"] = sheet_note.strip()
        if name in NOTES: item["note"] = NOTES[name]
        if not item.get("note"): item.pop("note", None)
        items.append(item)
    for c in cats:
        n = CATEGORY_NOTES.get(c["name"], prevcat.get(c["name"], {}).get("note"))
        if n: c["note"] = n
    json.dump({"currency": "RM", "updated": date.today().isoformat(), "source": "Owner's price list", "categories": cats}, open(OUT, "w"), indent=1, ensure_ascii=False)
    names = {i["name"] for c in cats for i in c["items"]}
    print(sum(len(c["items"]) for c in cats), "items")
    print("removed:", sorted(set(prev) - names)); print("added:", sorted(names - set(prev)))
    print("no photo:", [i["name"] for c in cats for i in c["items"] if c["kind"] == "food" and not any(i.get(k) for k in ("card", "img", "photo"))])

main(sys.argv[1])
