const{
  Client,
  Events,
  GatewayIntentBits,
  messageLink
}=require("discord.js");

//client作成
const client=new Client({
  intents: Object.values(GatewayIntentBits).filter(Number.isInteger)
});

//client login
client.login("MTMwOTEzMDYxMDQxMzE0NjE0Mw.GMaA3e.et3W5M4D6AsgWI_D4QWFQwtFL3_JiO4nrMDAio");
console.log("✅connected");

//client event登録

//prefix設定-------
const prefix="!";
//-----------------

//g!help-----------------------------
client.on(Events.MessageCreate,async(message)=>{
  client.channels.cache.get('11227056642085097512'||'1227056643775135835')
  if(message.content==="g!help"){
    message.reply("追加予定です！");
  }
})
//-----------------------------------

//確率シミュ--------------------------
client.on(Events.MessageCreate,async(message)=>{
  if(message.content.startsWith("%")){
    const kakuritu=message.content.slice(1);
    if(kakuritu<=100){
      var random=Math.random()*100;
      if(random>=kakuritu){
        message.reply("❌ ("+random+")");
      }else{
        message.reply("✅ ("+random+")");
      }
    }
  }
})
//-----------------------------------

//参加脱退ログ------------------------
client.on('guildMemberAdd',member=>{
  client.channels.cache.get('1227056609147097159').send(":green_circle:"+"<@"+member.id+">"+"が参加しました。");
})

client.on('guildMemberRemove',member=>{
  client.channels.cache.get('1227056609147097159').send(":red_circle:"+"<@"+member.id+">"+"が脱退しました。");
})
//-----------------------------------