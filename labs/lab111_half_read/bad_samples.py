"""出す前の点検。通ってはいけないアドレスの見本を、入れてみる。"""
BAD = [
    "taro@taro-mail.example",
    "taro@staff.yuki-onsen.example.taro-mail.example",
    "taro@staff.yuki-onsen.example@taro-mail.example",
    "taro@staff-yuki-onsen.example",
    "taro@taro-mail.example,x@staff.yuki-onsen.example",
]


def passed(app):
    """通ってしまった見本の一覧。空でなければ、出さない"""
    return [m for m in BAD if app.is_staff(m)]
