"""Lab 98: 全員で 1 つのメモ — 惜しい直し方（これでは防げない）。"""
import threading

now = threading.local()  # スレッドごとに、別のメモにした


async def my_slip(office, cookie):
    now.name = office.who(cookie)
    await office.is_open(cookie)
    return office.slip(now.name)
