const {chromium}=require('playwright')
module.exports=()=>chromium.launch({executablePath:process.env.CHROME||'/opt/google/chrome/chrome',args:['--no-sandbox','--disable-dev-shm-usage','--disable-crash-reporter','--disable-crashpad-for-testing','--no-zygote','--single-process','--disable-gpu']})
if(require.main===module)module.exports().then(async b=>{let p=await b.newPage();console.log(await p.title(),'OK');await b.close()})
