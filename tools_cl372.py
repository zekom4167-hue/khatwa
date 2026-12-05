p = '/home/sandbox/khatwa/docs/data/changelog.js'
s = open(p, encoding='utf-8').read()
line = '["3.72","مستوى C1 كبر: درسين جداد — وصف الرسوم والاتجاهات (plateau, surge, dip, fluctuate, bottom out) وإدارة الاجتماعات والمشاركة (agenda, minutes, action item, park, adjourn). كل درس ٨ كلمات بصوت وقاعدة و٤ جمل و٤ أسئلة. C1 بقى ٢١ درس، وإجمالي الدروس ١٢٣."],\n'
assert '"3.71"' in s
if '"3.72"' not in s:
    s = s.replace('["3.71"', line + '["3.71"', 1)
    open(p, 'w', encoding='utf-8').write(s)
print('ok')
