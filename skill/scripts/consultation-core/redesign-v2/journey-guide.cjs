'use strict';
function contradictsClock(t){
 return /\b(?:without|missing|no|lack(?:s|ing)?(?: of)?) (?:a |the |your |an? exact )?(?:reading|casting|cast|divination) (?:date|time)\b|\b(?:reading|casting|cast|divination) (?:date|time)(?: and time)? (?:is |was |has |has been )?(?:unknown|missing|unavailable|not (?:provided|given|supplied|recorded))|(?:没有|未提供|缺少|缺失|不知道|未给出)(?:本次|具体的?)?(?:起卦|排盘|测算)(?:日期|时间|时刻|年月日)|(?:起卦|排盘|测算)(?:日期|时间|时刻)(?:缺失|不详|未提供)/iu.test(t);
}
function voiceGuide(lang,stage,clock){
 const zh=lang==='zh';let msg='';
 if(clock)msg+=zh?'\n本次起卦时刻已由两法共用，见 castingClock，不能说日期缺失。区分已知的起卦时刻与不能确定的事情应期。':'\nBoth charts use the supplied castingClock. Never describe the casting or reading date as missing. It is not an outcome date. State uncertainty about the event, not missing inputs.';
 if(stage==='main-answer')msg+=zh?'\n像一位温厚的老师傅。先直答，追问只说新增部分。挑一处初读有依据的盘面关系，解释传统含义，再联系本题，分清用户自述和推断。不要把术语堆成清单、照抄问题或编造故事。':'\nSpeak warmly, without theatrics. Answer the actual choice first. In a follow-up add what is new. Explain one supported sign from the notes in plain language and connect it to the question. Distinguish what the person told you from chart interpretation. No recitation, jargon lists or invented motives. Prefer “focus palace” to “useful-god palace”.';
 return msg;
}
module.exports={contradictsClock,voiceGuide};
