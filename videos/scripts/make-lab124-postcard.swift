// Lab124 の当選はがき（白黒の絵）の部品を作り、labs/lab124_cut_off_address/_parts.py に書く。
// 使い方: python3 -I videos/scripts/make-lab124-parts.py（この中から呼ぶ）
import AppKit
func bitmap(_ w: Int, _ h: Int, dither: Bool = false, _ draw: (CGContext) -> Void) -> String {
  let c = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w, space: CGColorSpaceCreateDeviceGray(), bitmapInfo: 0)!
  c.setFillColor(gray: 1, alpha: 1); c.fill(CGRect(x: 0, y: 0, width: w, height: h))
  NSGraphicsContext.current = NSGraphicsContext(cgContext: c, flipped: false)
  draw(c)
  let p = c.data!.assumingMemoryBound(to: UInt8.self)
  var v = (0..<w*h).map { Float(p[$0]) }
  var out = ""
  for y in 0..<h { for x in 0..<w {
    let old = v[y*w+x], new: Float = old < 128 ? 0 : 255
    out += new == 0 ? "1" : "0"
    if dither { let e = old - new
      if x+1<w { v[y*w+x+1] += e*7/16 }
      if y+1<h { if x>0 { v[(y+1)*w+x-1] += e*3/16 }; v[(y+1)*w+x] += e*5/16; if x+1<w { v[(y+1)*w+x+1] += e/16 } } }
  } }
  return "\(w) \(h) \(out)"
}
func text(_ s: String, _ size: CGFloat, _ x: CGFloat, _ y: CGFloat, _ font: String = "HiraginoSans-W7") {
  NSAttributedString(string: s, attributes: [.font: NSFont(name: font, size: size)!, .foregroundColor: NSColor.black]).draw(at: NSPoint(x: x, y: y))
}
print("CRAB", bitmap(104, 100, dither: true) { _ in text("🦀", 88, 4, -2, "AppleColorEmoji") })
print("BASE", bitmap(400, 260) { c in
  c.setStrokeColor(gray: 0, alpha: 1); c.setLineWidth(4); c.stroke(CGRect(x: 4, y: 4, width: 392, height: 252))
  text("当選おめでとう！", 32, 122, 196); text("北の海の カニ 1 箱", 26, 122, 150)
  c.setLineWidth(2); c.move(to: CGPoint(x: 20, y: 116)); c.addLine(to: CGPoint(x: 380, y: 116)); c.strokePath()
  text("お届け先", 18, 22, 86); text("さくら市みどり町", 25, 22, 50)
})
for d in "0123456789-" { print("D\(d)", bitmap(17, 36) { _ in text(String(d), 25, d == "-" ? 3 : 0, 0) }) }
for (i, s) in ["山田 花子 様", "佐藤 様", "鈴木 様", "高橋 様", "伊藤 様", "渡辺 様", "中村 様", "小林 様"].enumerated() { print("N\(i)", bitmap(240, 38) { _ in text(s, 27, 0, 0) }) }
