import json, re
p = '/home/sandbox/khatwa/docs/data/reading8.js'
s = open(p, encoding='utf-8').read()
m = re.search(r'concat\((\[.*\])\);', s, re.S)
arr = json.loads(m.group(1))
if not any(r[0] == 'r-c2-10' for r in arr):
    arr.append(["r-c2-10", "C2", "The Discipline of Doubt", "انضباط الشك",
    "Doubt is often mistaken for paralysis, yet in serious inquiry it functions as a discipline. The researcher who suspends judgement is not indifferent to truth; she is refusing to let preference masquerade as evidence. This is harder than it sounds. Confirmation bias works quietly, selecting the cases that flatter our hypotheses and dropping the rest. The remedy is procedural rather than moral: pre-register the prediction, invite the objection, and keep a record of what would count as disproof. Institutions that reward certainty rarely cultivate such habits, which is why scepticism survives in small, stubborn pockets. Its practitioners are seldom celebrated, and their contribution is rarely visible. But a field that loses the capacity to doubt does not become confident; it becomes credulous, and it pays for that later.",
    [["الشك حسب النص بيعمل إيه في البحث الجاد؟", ["وظيفة منضبطة", "تعطيل كامل", "لا مبالاة بالحقيقة"], 0],
     ["تحيّز التأكيد بيشتغل إزاي؟", ["بيختار الحالات اللي بتوافق فرضيتنا", "بيوقف البحث", "بيغيّر البيانات"], 0],
     ["العلاج حسب النص؟", ["إجراءات: تسجيل التوقع ودعوة الاعتراض", "قوة إرادة بس", "تجنب النشر"], 0],
     ["المجال اللي بيفقد القدرة على الشك بيبقى إيه؟", ["ساذج ومصدّق", "أكثر ثقة", "أسرع"], 0]]])
js = "// C2 reading texts: advanced argumentative prose with comprehension questions\nwindow.READ=(window.READ||[]).concat(" + json.dumps(arr, ensure_ascii=False) + ");\n"
open(p, 'w', encoding='utf-8').write(js)
print('texts', len(arr))
