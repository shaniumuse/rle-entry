f=require('fs');
[p]=f.readdirSync('/input');
f.writeFileSync('/output/'+p.replace('in','out'),f.readFileSync('/input/'+p,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))