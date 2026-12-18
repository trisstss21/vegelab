"""Rebuilds content/menu.json from the owner's price list.

  python3 scripts/menu_from_excel.py "Vegelab menu prices.xlsx"

The spreadsheet decides which items exist, their order, codes, prices and dietary labels.
Photos, notes and badges are carried over from the current menu.json by item name.
Do not commit the spreadsheet: it also holds Oddle and Grab pricing.
"""
import json, os, re, sys
from openpyxl import load_workbook

OUT = "content/menu.json"
TAGS = {"Vegan": "V", "Dairy": "D", "Egg": "E", "Spicy": "S"}
# old website name -> spreadsheet name, where they differ
RENAMED = {
    "Plant-Based Chicken Chop Chezzy Tomato Rice": "Plant-Based Chicken Chop Cheezy Tomato Rice",
    "Vegan Margherita": "Margherita",
    "New York Cheesecake": "Eggless New York Cheesecake",
}
NEW_PHOTOS = {
    "Tofu Sumbat with Kuah Kacang": {"card": "/images/menu/tofu-sumbat-with-kuah-kacang.webp"},
    "Mashed Potato": {"card": "/images/menu/mashed-potato.webp"},
    "Pandan Coconut Cake": {"card": "/images/menu/pandan-coconut-cake.webp"},
    "Red Velvet Cake": {"photo": "/images/cakes/F8.webp"},
}
NOTES = {"US Potato Fries": "Served with mustard mayo, which contains egg"}
DRINKS = {"Coffee & Cold Drinks", "Juices", "Tea", "Healthy Drinks"}
IDS = {"Starters & Salads": "appetizers", "Plant-based Steak": "steak", "Cakes & Desserts": "desserts", "Coffee & Cold Drinks": "coffee", "Healthy Drinks": "drinks"}

def main(path):
    ws = load_workbook(path, data_only=True).worksheets[0]
    rows = [[c.value for c in r[:6]] for r in ws.iter_rows(min_row=7) if r[2].value and r[5].value is not None]
    old = json.load(open(OUT))
    prev = {RENAMED.get(i["name"], i["name"]): i for c in old["categories"] for i in c["items"]}
    prevcat = {c["name"]: c for c in old["categories"]}
    cats, extras = [], {}
    for cat, code, name, opt, diet, price in rows:
        price = round(float(price), 2); name = name.strip(); code = str(code).strip()
        if cat.endswith(" extras"):
            extras.setdefault(cat, []).append(f"{name[0].lower()}{name[1:]} {price:.2f}"); continue
        if not cats or cats[-1]["name"] != cat:
            cats.append({"id": IDS.get(cat, cat.lower()), "name": cat, "kind": "drink" if cat in DRINKS else "food", "items": []})
        items = cats[-1]["items"]; last = items[-1] if items else None
        opt = (opt or "").strip()
        if last and code != last["code"] and code == last["code"] + "V":        # vegan version of the dish above
            last["tags"].append("VO"); last["veganCode"] = code
            if price != last["price"]: last.update(price2=price, price2Label="Vegan"); last["priceLabel"] = "Regular"
            continue
        if last and code == last["code"]:                                          # cold or large
            last.update(price2=price, price2Label=opt); continue
        tags = [TAGS[t.strip()] for t in (diet or "").split(",") if t.strip()]
        assert ("V" in tags) == code.endswith("V"), f"{code} {name}: code and Vegan label disagree"
        item = {"code": code, "name": name, "price": price, "tags": tags}
        if opt in ("Hot",) or (opt == "Regular" and cat in DRINKS): item["priceLabel"] = opt
        p = prev.get(name, {})
        if "C" in p.get("tags", []): item["tags"].append("C")
        for k in ("note", "badge", "card", "img", "focus", "photo"):
            if p.get(k): item[k] = p[k]
        item.update(NEW_PHOTOS.get(name, {}))
        if name in NOTES: item["note"] = NOTES[name]
        items.append(item)
    for c in cats:
        n = prevcat.get(c["name"], {}).get("note")
        if c["name"] == "Rice" and "Rice extras" in extras: n = "Extras: " + ", ".join(extras["Rice extras"]) + "."
        if c["name"] == "Coffee & Cold Drinks": n = "Add-ons: " + ", ".join(extras["Coffee extras"]) + "." if "Coffee extras" in extras else None
        if n: c["note"] = n
    json.dump({"currency": "RM", "updated": old["updated"], "source": "Owner's price list", "categories": cats}, open(OUT, "w"), indent=1, ensure_ascii=False)
    names = {i["name"] for c in cats for i in c["items"]}
    print(sum(len(c["items"]) for c in cats), "items")
    print("removed:", sorted(set(prev) - names)); print("added:", sorted(names - set(prev)))
    print("no photo:", [i["name"] for c in cats for i in c["items"] if c["kind"] == "food" and not any(i.get(k) for k in ("card", "img", "photo"))])

main(sys.argv[1])
