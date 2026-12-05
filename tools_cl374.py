p = '/home/sandbox/khatwa/docs/data/changelog.js'
s = open(p, encoding='utf-8').read()
line = '["3.74","محادثتين C2 جداد في «محادثات متقدمة»: مكالمة مع مستثمر (أرقام ووعود مشروطة) ولجنة أخلاقيات البحث (informed consent, undue influence). ٨ أسطر لكل محادثة بصوت أمريكي وترجمة عربية وملاحظة لغوية. المحادثات بقت ١١."],\n'
assert '"3.73"' in s
if '"3.74"' not in s:
    s = s.replace('["3.73"', line + '["3.73"', 1)
    open(p, 'w', encoding='utf-8').write(s)
print('ok')
