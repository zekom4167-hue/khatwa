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
]};
window.DLG=window.DLG||{};
window.DATA.forEach(function(l){(NEW[l.id]||[]).forEach(function(n){if(l.lessons.some(function(x){return x.id===n.id}))return;if(n.ex&&n.g&&!n.g.ex){n.g.ex=n.ex;delete n.ex}n.vid=[];l.lessons.push(n)})});
})();
