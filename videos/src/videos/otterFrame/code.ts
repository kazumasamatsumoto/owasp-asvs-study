import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab174_otter_frame/exercise.py',
  start: 5,
  code: `def approve(number, seen):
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
    return ad.picture, ad.link`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab174_otter_frame/solution.py',
  start: 8,
  code: `def digest(ad):
    """画面に出る物、全部の指紋"""
    body = json.dumps([ad.picture, ad.link])
    return hashlib.sha256(body.encode()).hexdigest()


def approve(number, seen):
    """審査の係が、合格にする。seen は、係が見た広告"""
    ADS[number].approved = digest(seen)  # ✅ 見た中身に、合格を付ける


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
    if digest(ad) != ad.approved:  # ✅ 出す直前に、くらべる
        raise Refused("合格した広告と、ちがいます")
    return ad.picture, ad.link`,
};
