f=require('fs');n=f.readdirSync('/input')[0];b=f.readFileSync('/input/'+n);for(i=0;i<b.length;i++){c=b[i]|32;if(c>96&&c<123)b[i]^=32}f.writeFileSync('/output/'+n.slice(0,-3)+'.out',b)

