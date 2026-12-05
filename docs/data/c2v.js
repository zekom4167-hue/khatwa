// C2 expansion round 5: risk, uncertainty and precaution
window.DATA=(window.DATA||[]);
(function(){
var NEW={"C2":[
{id:"c2-27",t:"المخاطر وعدم اليقين",en:"Risk, Uncertainty & Precaution",
v:[["likelihood","احتمالية الحدوث"],["exposure","التعرّض للخطر"],["mitigate","يخفّف (الأثر)"],["contingency","خطة طوارئ/احتياطي"],["worst-case","أسوأ سيناريو"],["hedge","يتحوّط"],["precaution","احتياط"],["unforeseen","غير متوقع"]],
g:{t:"الخطر = احتمال × أثر",b:"<p>لما نتكلم عن الخطر بنفصل بين <b>likelihood</b> (قد إيه ممكن يحصل) والأثر (لو حصل يوجع قد إيه). <b>mitigate</b> معناها تقلّل الأثر، مش تمنع الحدوث.</p><p>الشركات بتجهّز <b>a contingency plan</b> للـ<b>worst-case scenario</b>، وبتتحوّط (<b>hedge</b>) عشان ما تحطش كل البيض في سلة واحدة.</p><p class='tip'>💡 <b>unforeseen</b> = ما كانش في الحسبان؛ <b>precaution</b> = خطوة بتاخدها قبل ما تحتاجها.</p>",
ex:[["The likelihood of delay is low, but the impact would be severe.","احتمال التأخير قليل، لكن أثره هيكون شديد."],
["We mitigate exposure by splitting the investment across markets.","بنخفّف التعرّض للخطر بتوزيع الاستثمار على أكتر من سوق."],
["Every project needs a contingency plan for the worst-case scenario.","كل مشروع محتاج خطة طوارئ لأسوأ سيناريو."],
["Taking an umbrella is a simple precaution against unforeseen rain.","أخد الشمسية احتياط بسيط ضد مطر غير متوقع."]]},
q:[["The ___ of failure is low, but the cost would be high.",["likelihood","precaution","contingency"],0,"likelihood = احتمالية الحدوث."],
["To ___ a risk means to reduce its impact.",["mitigate","hedge on","ignore"],0,"mitigate = يخفّف الأثر."],
["A backup plan in case things go wrong is a ___ plan.",["contingency","precaution","likelihood"],0,"contingency plan = خطة طوارئ."],
["An ___ event is one nobody expected.",["unforeseen","worst-case","exposed"],0,"unforeseen = غير متوقع."]]}
,{id:"c2-28",t:"الإقناع والحجّة",en:"Persuasion & Argument",
v:[["premise","مقدمة منطقية"],["rebut","يفنّد/يردّ"],["concede","يسلّم بنقطة"],["fallacy","مغالطة"],["cogent","مقنع ومحكم"],["sway","يؤثر في الرأي"],["rhetoric","البلاغة/الخطابة"],["counterargument","حجة مضادة"]],
g:{t:"الحجّة القوية بتبدأ من مقدمة سليمة",b:"<p>أي حجّة تبدأ بـ<b>premise</b>. لو المقدمة غلط، النتيجة بتقع حتى لو الأسلوب جميل. <b>cogent</b> تعني إن الحجّة محكمة ومقنعة منطقياً، مش بس مؤثرة.</p><p>الشخص الذكي <b>concedes</b> النقطة الصحيحة عند الخصم، وبعدين <b>rebuts</b> الباقي بدليل. التسليم بنقطة بيقوّي مصداقيتك.</p><p class='tip'>💡 <b>fallacy</b> = خطأ في التفكير بيبان كأنه منطقي؛ <b>rhetoric</b> = فن التأثير بالكلام، وممكن يكون فارغ لو من غير دليل.</p>",
ex:[["Her argument collapses because the premise is false.","حجتها بتنهار لأن المقدمة غلط."],
["He conceded the point, then rebutted the rest with data.","سلّم بالنقطة، وبعدين فنّد الباقي بالبيانات."],
["A cogent case needs evidence, not just rhetoric.","الحجة المحكمة محتاجة دليل، مش بس بلاغة."],
["Every strong essay answers the best counterargument.","كل مقال قوي بيرد على أقوى حجة مضادة."]]},
q:[["An argument built on a false ___ cannot be sound.",["premise","sway","rhetoric"],0,"premise = مقدمة منطقية."],
["To ___ a claim is to argue against it with evidence.",["rebut","concede","sway"],0,"rebut = يفنّد."],
["A reasoning error that looks valid is a ___.",["fallacy","premise","cogent"],0,"fallacy = مغالطة."],
["A ___ argument is clear, logical and convincing.",["cogent","rhetorical","unforeseen"],0,"cogent = مقنع ومحكم."]]}]};
window.DLG=window.DLG||{};
window.DATA.forEach(function(l){(NEW[l.id]||[]).forEach(function(n){if(l.lessons.some(function(x){return x.id===n.id}))return;if(n.ex&&n.g&&!n.g.ex){n.g.ex=n.ex;delete n.ex}n.vid=[];l.lessons.push(n)})});
})();
