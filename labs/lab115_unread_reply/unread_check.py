"""返事を捨てている行を探す点検。names は、返事を必ず見てほしい関数の名前。"""
import ast


def unread(code, names):
    found = []
    for node in ast.walk(ast.parse(code)):
        if isinstance(node, ast.Expr) and isinstance(node.value, ast.Call):  # 呼んだだけの行
            if getattr(node.value.func, "id", "") in names:
                found.append(node.lineno)
    return found
