import json, re
p = '/home/sandbox/khatwa/docs/data/reading8.js'
s = open(p, encoding='utf-8').read()
m = re.search(r'concat\((\[.*\])\);', s, re.S)
arr = json.loads(m.group(1))
if not any(r[0] == 'r-c2-11' for r in arr):
    arr.append(["r-c2-11", "C2", "The Tyranny of Metrics", "طغيان المقاييس",
    "What gets measured gets managed, the saying goes, and modern institutions have taken it literally. Hospitals count waiting times, schools count test scores, newsrooms count clicks. Each metric began as a proxy for something worth having, and each, given enough pressure, drifts towards its own maximisation at the expense of the purpose it once served. This is not a failure of individual integrity but a predictable consequence of measurement: when a number becomes the target, the behaviour it rewarded is quietly replaced by behaviour that produces the number. The remedy is not to abandon measurement, which would be worse, but to hold several indicators in tension, revisit what each one stands for, and keep a space for judgement that no dashboard can capture. Institutions that forget this do not become efficient; they become legible, which is a different thing entirely.",
    [["المقاييس بتبدأ إزاي حسب النص؟", ["مؤشر بديل عن شيء أهم", "هدف نهائي", "أداة إعلانية"], 0],
     ["لما الرقم يبقى هو الهدف بيحصل إيه؟", ["السلوك بيتغير لإنتاج الرقم", "الجودة بتزيد", "المقياس بيختفي"], 0],
     ["العلاج اللي بيقترحه النص؟", ["أكثر من مؤشر في توازن مع مساحة للحكم", "إلغاء القياس", "زيادة عدد المقاييس فقط"], 0],
     ["«تصبح واضحة للقياس» (legible) هنا معناها؟", ["سهلة الحساب ومش بالضرورة أفضل", "أكثر كفاءة", "أكثر أماناً"], 0]]])
js = "// C2 reading texts: advanced argumentative prose with comprehension questions\nwindow.READ=(window.READ||[]).concat(" + json.dumps(arr, ensure_ascii=False) + ");\n"
open(p, 'w', encoding='utf-8').write(js)
print('texts', len(arr))
