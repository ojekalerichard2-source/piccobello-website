module.exports={async redirects(){return[
{source:'/',has:[{type:'cookie',key:'lang',value:'(?<l>de|en|fr|ar)'}],destination:'/:l',permanent:false},
{source:'/',destination:'/de',permanent:false}]}}
