#!/usr/bin/env python3
"""bentoUI page ledger: finds every page from the router itself and tracks the loop so no page is missed.

Usage (run from the repo root, or pass --root):
  pages.py init     [--root DIR]        scan routes, create/refresh .bentoui/progress.json (keeps existing statuses)
  pages.py next     [--root DIR]        print the next page that is not done (exit 3 when none are left)
  pages.py mark ROUTE STATUS [--note TEXT]   STATUS: done | issue | skip | pending
  pages.py widths ROUTE W[,W...]      record the widths checked for a page
  pages.py status   [--root DIR]        counts plus every page that is not done

Route sources:
  Next.js app router : every page.tsx/page.jsx/page.ts/page.js under app/ or src/app/
                       (route groups like (app) are dropped; [param] and [...slug] are kept)
  React Router (file routes, e.g. the Shopify embedded app): app/routes/*.tsx except webhooks/api/auth resource routes
"""
import argparse, datetime, json, os, re, sys

LEDGER_DIR = ".bentoui"
LEDGER = "progress.json"
PAGE_FILES = ("page.tsx", "page.jsx", "page.ts", "page.js")
SKIP_DIRS = {"node_modules", ".next", ".git", "dist", "build", ".turbo", ".vercel", "coverage"}


def now():
    return datetime.datetime.now().isoformat(timespec="seconds")


def next_routes(root):
    found = []
    for base in ("src/app", "app"):
        app_dir = os.path.join(root, base)
        if not os.path.isdir(app_dir):
            continue
        for dirpath, dirnames, filenames in os.walk(app_dir):
            dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS and not d.startswith("_") and not d.startswith("@")]
            if not any(f in filenames for f in PAGE_FILES):
                continue
            rel = os.path.relpath(dirpath, app_dir)
            parts = [] if rel == "." else rel.split(os.sep)
            url = "/" + "/".join(p for p in parts if not (p.startswith("(") and p.endswith(")")))
            src = os.path.join(base, rel, next(f for f in PAGE_FILES if f in filenames)).replace("/./", "/")
            found.append({"route": url if url != "/" else "/", "file": src, "kind": "next"})
        if found:
            break
    return found


def remix_routes(root):
    routes_dir = os.path.join(root, "app", "routes")
    if not os.path.isdir(routes_dir):
        return []
    out = []
    for name in sorted(os.listdir(routes_dir)):
        full = os.path.join(routes_dir, name)
        if os.path.isdir(full):
            entry = next((f for f in ("route.tsx", "route.jsx") if os.path.exists(os.path.join(full, f))), None)
            if not entry:
                continue
            stem, src = name, os.path.join("app/routes", name, entry)
        else:
            stem, ext = os.path.splitext(name)
            if ext not in (".tsx", ".jsx"):
                continue
            src = os.path.join("app/routes", name)
        if re.match(r"^(webhooks|api|auth\.\$|\$)", stem) or stem.startswith("_") and stem.count(".") == 0 and stem != "_index":
            continue  # resource routes and layouts have no screen of their own
        text = open(os.path.join(root, src), encoding="utf-8", errors="ignore").read()
        if "export default" not in text:
            continue  # loader/action-only resource route
        segs = [s for s in stem.split(".") if s not in ("_index",) and not s.startswith("_")]
        url = "/" + "/".join(":" + s[1:] if s.startswith("$") else s for s in segs)
        out.append({"route": url, "file": src, "kind": "react-router"})
    return out


def scan(root):
    pages = next_routes(root) or remix_routes(root)
    seen, uniq = set(), []
    for p in pages:
        if p["route"] in seen:
            continue
        seen.add(p["route"])
        params = re.findall(r"\[[^\]]+\]|:[A-Za-z_]+", p["route"])
        # the first param is usually the workspace/tenant (comes from the session); later ones need a real record
        p["dynamic"] = len(params) > 1 or (len(params) == 1 and not p["route"].startswith(("/[", "/:", "/t/[")))
        p["catch_all"] = "[..." in p["route"] or "[[..." in p["route"]
        uniq.append(p)
    return sorted(uniq, key=lambda p: (p["route"].count("/"), p["route"]))


def load(root):
    path = os.path.join(root, LEDGER_DIR, LEDGER)
    if not os.path.exists(path):
        sys.exit("No ledger yet. Run: pages.py init")
    return path, json.load(open(path))


def save(path, data):
    data["updated"] = now()
    json.dump(data, open(path, "w"), indent=2)


def cmd_init(root):
    pages = scan(root)
    if not pages:
        sys.exit(f"No pages found under {root} (looked for app router page files and app/routes).")
    os.makedirs(os.path.join(root, LEDGER_DIR), exist_ok=True)
    path = os.path.join(root, LEDGER_DIR, LEDGER)
    old = json.load(open(path)) if os.path.exists(path) else {"pages": {}}
    merged = {}
    for p in pages:
        prev = old["pages"].get(p["route"], {})
        merged[p["route"]] = {**p, "status": prev.get("status", "skip" if p["catch_all"] else "pending"),
                              "widths": prev.get("widths", []), "note": prev.get("note", "catch-all fallback route" if p["catch_all"] else "")}
    gone = sorted(set(old["pages"]) - set(merged))
    data = {"root": os.path.abspath(root), "created": old.get("created", now()), "pages": merged}
    save(path, data)
    gi = os.path.join(root, ".gitignore")
    if os.path.exists(gi) and LEDGER_DIR not in open(gi).read():
        print(f"note: add '{LEDGER_DIR}/' to .gitignore so the ledger is not committed")
    print(f"{len(merged)} pages in ledger ({sum(1 for p in merged.values() if p['dynamic'])} dynamic). Ledger: {path}")
    if gone:
        print("removed (no longer in the router):", ", ".join(gone))


def cmd_next(root):
    _, data = load(root)
    for route, p in data["pages"].items():
        if p["status"] in ("pending", "issue"):
            print(json.dumps({"route": route, **{k: p[k] for k in ("file", "dynamic", "status", "widths", "note")}}, indent=2))
            return
    print("ALL PAGES DONE")
    sys.exit(3)


def cmd_mark(root, route, status, note):
    if status not in ("done", "issue", "skip", "pending"):
        sys.exit("status must be done | issue | skip | pending")
    path, data = load(root)
    if route not in data["pages"]:
        close = [r for r in data["pages"] if route.strip("/") in r]
        sys.exit(f"unknown route {route}. Close matches: {close[:5]}")
    data["pages"][route]["status"] = status
    if note is not None:
        data["pages"][route]["note"] = note
    data["pages"][route]["at"] = now()
    save(path, data)
    cmd_status(root, brief=True)


def cmd_widths(root, route, widths):
    path, data = load(root)
    data["pages"][route]["widths"] = sorted({int(w) for w in widths.split(",")} | set(data["pages"][route].get("widths", [])))
    save(path, data)


def cmd_status(root, brief=False):
    _, data = load(root)
    counts = {}
    for p in data["pages"].values():
        counts[p["status"]] = counts.get(p["status"], 0) + 1
    total = len(data["pages"])
    print(f"{counts.get('done', 0)}/{total} done | " + " ".join(f"{k}={v}" for k, v in sorted(counts.items())))
    if not brief:
        for r, p in data["pages"].items():
            if p["status"] != "done":
                print(f"  [{p['status']}] {r}" + (f"  — {p['note']}" if p.get("note") else ""))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["init", "next", "mark", "widths", "status"])
    ap.add_argument("args", nargs="*")
    ap.add_argument("--root", default=".")
    ap.add_argument("--note")
    a = ap.parse_args()
    if a.cmd == "init":
        cmd_init(a.root)
    elif a.cmd == "next":
        cmd_next(a.root)
    elif a.cmd == "mark":
        cmd_mark(a.root, a.args[0], a.args[1], a.note)
    elif a.cmd == "widths":
        cmd_widths(a.root, a.args[0], a.args[1])
    else:
        cmd_status(a.root)
