'use strict';
const object=(properties)=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false});
const string={type:'string'},strings={type:'array',items:string};
const ids=values=>({type:'array',items:{type:'string',enum:values},maxItems:6});
function initialSchema(method,values){return object({method:{type:'string',enum:[method]},claims:{type:'array',minItems:1,maxItems:5,items:object({text:string,referenceIds:ids(values)})},uncertainties:{type:'array',maxItems:3,items:string}});}
function draftSchema(values,language){
 const option=object({text:{type:'string',maxLength:530},referenceIds:{...ids(values),minItems:1},nouns:audit});
 return object({outcome:{type:'string',enum:['leaning','uncertain','practical']},conclusion:{type:'string',maxLength:language==='en'?600:260},
  paragraphs:{type:'array',maxItems:1,items:object({kind:{type:'string',enum:['explanation','advice','acknowledgement']},text:{type:'string',maxLength:470},referenceIds:ids(values)})},
  nextStep:{type:'string',maxLength:language==='en'?600:350},options:object({ordinary:{type:'integer',minimum:1,maximum:100},brief:option,full:option})});
}
const audit={type:'array',minItems:1,maxItems:240,items:{type:'string',minLength:1,maxLength:101}};
const primaryReviewSchema=object({verdict:{type:'string',enum:['pass','revise']},userVerdict:{type:'string',enum:['pass','revise']},reason:string,nouns:audit});
const secondaryReviewSchema=object({verdict:{type:'string',enum:['pass','revise']},userVerdict:{type:'string',enum:['pass','revise']},nounVerdict:{type:'string',enum:['pass','corrected','revise']},corrected:{...audit,minItems:0},reason:string});
module.exports={initialSchema,draftSchema,primaryReviewSchema,secondaryReviewSchema};
