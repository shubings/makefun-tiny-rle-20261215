f=require('fs');i=f.readdirSync('/input')+'';f.writeFileSync('/output/'+i.slice(0,-2)+'out',(f.readFileSync('/input/'+i)+'').match(/[A-Z]+/g).join`
`.replace(/(.)\1*/g,m=>m.length+m[0]))