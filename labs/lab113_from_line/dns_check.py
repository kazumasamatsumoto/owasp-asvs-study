"""自分のドメインの点検。名前をかたったメールを、ほかの会社にも断ってもらうための 2 行が、DNS にあるか。"""


def missing(txt, domain):
    spf = txt.get(domain, "")
    dmarc = txt.get("_dmarc." + domain, "")
    out = []
    if not (spf.startswith("v=spf1") and spf.endswith("-all")):
        out.append("SPF")
    if not (dmarc.startswith("v=DMARC1") and "p=reject" in dmarc):
        out.append("DMARC")
    return out
