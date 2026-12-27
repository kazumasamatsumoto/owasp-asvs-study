"""Lab 174: カワウソの、額ぶち — ここを修正してください。"""
from _live import ADS, Refused


def approve(number, seen):
    """審査の係が、合格にする。seen は、係が見た広告"""
    ADS[number].status = "合格"  # ❌ 番号に、合格を付けている


def edit(owner, number, picture=None, link=None):
    """広告主が、画像やリンク先を直す"""
    ad = ADS[number]
    if ad.owner != owner:
        raise Refused("あなたの広告では、ありません")
    ad.picture = picture or ad.picture
    ad.link = link or ad.link


def show(number):
    """駅前の画面に出す"""
    ad = ADS[number]
    if ad.status != "合格":
        raise Refused("審査に、合格していません")
    return ad.picture, ad.link
