import Foundation
import CoreText
import CoreGraphics
let a=CommandLine.arguments
let url=URL(fileURLWithPath:a[1]) as CFURL
let ds=CTFontManagerCreateFontDescriptorsFromURL(url) as! [CTFontDescriptor]
let em:CGFloat=400
let f=CTFontCreateWithFontDescriptor(ds[0],em,nil)
var used=Set<CGGlyph>()
var out:[String:Any]=[:]
for g in a[2].split(separator:" ").map(String.init){
 let s=NSAttributedString(string:g,attributes:[kCTFontAttributeName as NSAttributedString.Key:f])
 let l=CTLineCreateWithAttributedString(s)
 var arr:[[Double]]=[]
 for r in CTLineGetGlyphRuns(l) as! [CTRun]{let n=CTRunGetGlyphCount(r)
  let rf=(CTRunGetAttributes(r) as NSDictionary)[kCTFontAttributeName as String] as! CTFont
  if CTFontCopyPostScriptName(rf) != CTFontCopyPostScriptName(f){print("FALLBACK",g)}
  var gs=[CGGlyph](repeating:0,count:n),ps=[CGPoint](repeating:.zero,count:n)
  CTRunGetGlyphs(r,CFRange(),&gs);CTRunGetPositions(r,CFRange(),&ps)
  for i in 0..<n{used.insert(gs[i]);arr.append([Double(gs[i]),Double(ps[i].x),Double(ps[i].y)])}}
 out[g]=["g":arr,"w":CTLineGetTypographicBounds(l,nil,nil,nil)]
}
try! JSONSerialization.data(withJSONObject:out).write(to:URL(fileURLWithPath:a[3]+"/layout.json"))
let W=1300,H=700
for g in used{
 var d=[UInt8](repeating:0,count:W*H)
 let c=CGContext(data:&d,width:W,height:H,bitsPerComponent:8,bytesPerRow:W,space:CGColorSpaceCreateDeviceGray(),bitmapInfo:0)!
 c.setFillColor(CGColor(gray:1,alpha:1))
 var gg=g,p=CGPoint(x:200,y:220)
 CTFontDrawGlyphs(f,&gg,&p,1,c)
 let nm=CTFontCopyNameForGlyph(f,g) as String? ?? "?"
 var h="P5\n\(W) \(H)\n255\n".data(using:.ascii)!;h.append(contentsOf:d)
 try! h.write(to:URL(fileURLWithPath:"\(a[3])/\(g).pgm"));print(g,nm)
}
