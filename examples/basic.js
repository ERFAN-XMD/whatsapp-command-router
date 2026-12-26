const{createRouter}=require('../src');const bot=createRouter({prefix:'.'});bot.register('menu',()=>'Main menu',{aliases:['help']});bot.dispatch('.help').then(console.log);
