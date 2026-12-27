// THE SCRIPT, version 11 (27.12.2026). Every spoken line of the story in one file.
// Load it right after the main <script> of index.html: <script src="script.js"></script>
const SCRIPT={
 // she was at the funeral, at the back, and went home the same evening. A week later the letter comes to the office, with a key in it
 opening:[
  ['funeral',"My dear grandchild. By now you've been to my funeral. I'm guessing you stood at the back, and left before the soup."],
  ['office',"That was us, before the desk. I heard it in your voice, every Sunday. Nobody should be that tired of a chair."],
  ['letter',"So here is a key. The house is yours now. So is Bokeh. Feed him at seven-thirty. He will say it's seven."],
  ['road',"You used to know the way. You were six. You ran ahead of me, and I pretended I couldn't keep up."],
  ['house',"The rest is in my old box. Walk slowly, look closely. They're all waiting to meet you properly.\nAll my love, Grandma Nora"]],
 diary:[
  "1956. I am ten. Every evening we all meet in the square, around the Lumen Stone. When it glows, everybody is lucky.",
  "Founders' Day. Everyone wanted to hold it. Everyone pushed. It cracked, five sparks flew away, and the colour went out of the town.",
  "I found one piece and hid it. One piece makes one person lucky. Luck you don't share goes bad.",
  "If I can't find all five, my grandchild will. Somebody is watching the house. I think it's..."],
 diaryEnd:"And that's where it stops. Ten pages, torn out. Somebody was in this house. While I was napping.",
 convos:{
  bk_meet:[
   ['bokeh',"You left before the soup. I saw you, at the back. I'm Bokeh. I came with the house.",["You can talk?"]],
   ['bokeh',"Long story. It starts with a stone and it ends with me hungry.",["I'm Nora's grandchild."]],
   ['bokeh',"I know. Same shoes, no plan. She left you a box. On the table. Open it.",["Okay"]]],
  after_diary:[
   ['bokeh',"Take her camera. It sees what people stopped seeing.",["Who tore the pages out?"]],
   ['bokeh',"No idea. Ask Milo. Harbour office, across the square. He says hello to everyone, even seagulls.",["Let's go"]]],
  milo1:[
   ['moss',"Hey! Welcome! I'm Milo. I look after the harbour. And anything the sea brings back.",["Hi. I'm Nora's grandchild."]],
   ['moss',"I thought so. You stood at the back, with no umbrella. I'm so sorry. She brought me lemonade every Thursday. I still put out two cups.",["Someone tore pages from her diary."]],
   ['moss',"From Nora's house? Nobody here locks a door. Nobody had to. Go to Rosie, the striped awning. Rosie hears everything.",["Thanks, Milo"]]],
  rosie1:[
   ['fennel',"Nora's nose, Nora's walk. You're the grandchild! I'm Rosie. You left before the soup, I had to hear about you from OTHER people!",["Someone was in Nora's house."]],
   ['fennel',"I KNEW it. Two in the morning, the night after the funeral, I heard a door. I said, Rosie, that is not the wind.",["Did you see who?"]],
   ['fennel',"No, and it's killing me. But Nora walked the same path every morning. She said it told her things. Go. Then come tell me first.",["I'll walk it"]]],
  silas1:[
   ['zalman',"You walk like her. Sit. Mind the wood shavings.",["Were you at her grave at midnight?"]],
   ['zalman',"I bring flowers before the birds wake up. At my age, midnight and morning are the same thing.",["She left a locked attic."]],
   ['zalman',"She gave me the key in case somebody came who asks before they take. You asked. Here.",["Thank you, Silas"]]],
  dot1:[
   ['dot',"Officer Dot. This is Officer Biscuit. State your business.",["What happened at the cemetery?"]],
   ['dot',"Midnight. One person. Running. Biscuit has the smell, I have the plaster.",["Was it Silas?"]],
   ['dot',"Silas needs ten minutes for the stairs. Whoever this was, was fast. Go and look. Photograph everything.",["Yes, Officer"]]],
  agnes1:[
   ['petunia',"The museum is open. The archive is not. Please don't lean on the whale.",["I'm looking for 1956."]],
   ['petunia',"Everyone who looks for 1956 is looking for someone to blame.",["I'm looking for my grandmother."]],
   ['petunia',"...Nora returned her books late. For forty years. Bring me a reason to trust you, and we'll see about the archive.",["I will"]]],
  holt1:[
   ['noni',"You must be Nora's grandchild! Simon Holt. Whatever you need, just ask. Really. Anything.",["That's kind."]],
   ['noni',"That's what neighbours are for. It's a lot, going through an old house. Find anything interesting?",["Just a diary."]],
   ['noni',"A diary. How lovely. If it gets too heavy, I'm happy to hold on to it for you.",["I'm fine, thanks"]]],
  martha1:[
   ['miri',"If it's about fish, talk. If not, be quick.",["I heard something was stolen."]],
   ['miri',"My mother's tin. From 1956. I've kept salt in it all my life. Yesterday, a clean circle on the shelf.",["I'll look for it."]],
   ['miri',"Hm. Nobody offered. Take some salmon. It's too salty. Take it.",["Thank you, Martha"]]],
  wren1:[
   ['lou',"Ah. That camera. I know it better than you do.",["You knew Nora?"]],
   ['lou',"Forty years of letters. When they stopped coming, I took the boat. I was four days late.",["Are you buying things from 1956?"]],
   ['lou',"I buy what people forget. I don't take what they miss. But somebody here does. Look with this lens, it remembers.",["What does it cost?"]]],
  mayor1:[
   ['pim',"Mayor Edward Crane! You're standing in the future Museum of 1956. Mind the ribbon.",["Why 1956?"]],
   ['pim',"Because it's... historic. Very historic. Next question.",["Do you have a list?"]],
   ['pim',"Of course I have a list. On my desk. I'm a man with nothing to hide. Please don't read page two.",["I'll read page one"]]],
  milo2:[
   ['moss',"You're here about the tin. I found it in one of my crates. I felt sick.",["How did it get there?"]],
   ['moss',"Every month I get an envelope. Money, and a list of old things. I find them, I leave them on the pier. I never asked who.",["Milo..."]],
   ['moss',"I know. I wanted to finish my boat. I'll take the tin back to Martha myself. She'll shout. She should.",["I'm glad you told me"]]],
  simon2:[
   ['noni',"You're pointing that camera at me again. Something on my face?",["Nice watch."]],
   ['noni',"This? Found it in the creek when I was ten. Best day of my life. I never take it off.",["Can I see it?"]],
   ['noni',"No. Sorry. No. It's fragile. Say hi to Bokeh for me.",["Sure"]]],
  kids2:[
   ['twins',"June: You want Dad's watch. Theo: It shines pink. We looked through your camera.",["You looked through my camera?"]],
   ['twins',"June: That's not the important part. Theo: He puts it on the sink when he showers.",["Don't get in trouble for me."]],
   ['twins',"June: We're borrowing it. Theo: Borrowing is when you're scared the whole time.",["Bring it right back"]]],
  theo:[
   ['twins',"Theo: Can I say something, and you don't tell Dad?",["You can tell me."]],
   ['twins',"Theo: The night after Nora's funeral he went running. In the middle of the night. He told Mom he was asleep.",["Are you sure it was him?"]],
   ['twins',"Theo: He has red shoes. They were wet. June: We didn't want it to be him.",["I know. Thank you."]]],
  dot2:[
   ['dot',"Size eleven, red rubber, wet sand. Say the name. I want to hear somebody else say it.",["Simon Holt."]],
   ['dot',"He paid for half of this town. Biscuit growled at him from the first day. I told Biscuit to be polite.",["Biscuit was right."]],
   ['dot',"Biscuit gets a medal. You don't go to Simon alone. That's an order.",["Understood"]]],
  milo3:[
   ['moss',"The envelopes. I kept one. It's Holt paper. I think I knew. I just liked him.",["We all did."]],
   ['moss',"I spent years finding things for him. So now use me. I carry, I row, I knock on doors.",["Knock on every door"]]],
  silas3:[
   ['zalman',"The fourth one never left the hill. It went into the founders' bell. It hasn't rung since.",["You knew all this time?"]],
   ['zalman',"Nora asked me to keep quiet until somebody came who would give it back. Seventy years. My back hurts from it.",["I'll give it back."]],
   ['zalman',"Then go up. I'll wait down here. Tell me what it sounds like.",["I will"]]],
  how_walk:[
   ['bokeh',"This part is real. You walk out there, we walk in here.",["For how long?"]],
   ['bokeh',"As long as you picked. Slow is fine. Nora was slow. Once on the way I'll ask for a picture, and that's it.",["Only one?"]],
   ['bokeh',"One. Stop first, then look up, then shoot. I'd like you to come back in one piece.",["Got it"]]],
  tablet:[
   ['fennel',"See this? A tablet! My nephew sent it. I pressed one button and now I have a shop in it.",["What's inside?"]],
   ['fennel',"Gifts, clothes, things for that sad house. You pay in coins, coins come from walking. I'm good for your health!",["Show me"]]]},
 why:[
  "The night the stone broke, five pieces flew over my head. I was asleep on the pedestal.",
  "I woke up with a voice. Somebody had to remember where they went, and I was the only one lying down.",
  "When all five are home, maybe I go back to meowing. Don't look at me like that."],
 nora:[
  "She walked when she was sad. When she was happy she walked further.",
  "She talked to the houses. Good morning, Martha's chimney. The chimney never answered. I checked.",
  "She kept one photo face down. I never asked. She never fed me late, I never asked. That was the deal."],
 // before Milo: everybody is friendly in their own way, and everybody sends you to him
 first:{
  dot:"New person. No form. Milo does the welcoming, I do the forms. Harbour office. Go.",
  fennel:"Wait! Don't say a word! Milo will sulk if he isn't the first to welcome you. Go, go, and come straight back!",
  miri:"I'm smoking fish. Milo does hello."},
 // when somebody has no part in the story right now: one line, one answer
 small:{
  moss:["The boat's almost finished. It's been almost finished for eleven years.","Tide's bringing in good stuff today. One boot. Left."],
  fennel:["I can't talk. Well, two minutes. Well, sit down.","You didn't hear it from me. You will, though."],
  miri:["You're too thin. Take a piece.","It's adequate today. The smoke. Not you. You too, maybe."],
  zalman:["Cedar tells you where it wants to be cut. People don't.","Nora would've liked this light."],
  dot:["Nothing to report. Biscuit disagrees.","You're walking on the right side of the path. I noticed."],
  petunia:["You may look. Looking is free.","Someone put the whale's sign back straight. If it was you, thank you."],
  twins:["June: We're not hiding. Theo: We're hiding. June: THEO.","Theo: Is Bokeh allowed in a treehouse? June: We already made him a chair."],
  noni:["Good to see you out and about! How's the house? Still sorting through things?","If you ever get tired of that old camera, tell me first."],
  lou:["Every clock in here stopped the minute I left a town. That one still ticks.","The parrot says hello. The parrot says a lot of things."],
  pim:["I've been practising with the scissors. It's all in the wrist.","I'm not avoiding you. I'm avoiding everyone. It's different."]},
 // lines that belong to one stage only (0 = stage 1)
 stage:{
  0:{moss:"Did you find Rosie? Striped awning. Follow the talking.",fennel:"Still here? Nora's path, go! I want news before lunch.",miri:"Nora's grandchild. Hm. She walked past at seven every day. I set my clock by her.",dot:"I'm filing a report about your diary. Under B. For Bad."},
  1:{moss:"Silas? At night? No. He's the best man here. Check on him, will you?",fennel:"Midnight! At a CEMETERY! I had to sit down. I told it to four people sitting down."},
  2:{zalman:"Agnes will say no. She says no to everything once. Ask again.",fennel:"Agnes measured the museum window. With a RULER. Who measures a window?"},
  3:{petunia:"My lamp is gone. I can read in the dark. I don't want to.",fennel:"A stranger, with a PARROT, the same week things disappear. I'm just saying it in order."},
  4:{lou:"She sold me the compass so she could fix the roof. She made me promise to sell it back.",moss:"The Mayor asked me for a crate. A crate! What does he put in it? I didn't ask. I never ask. I should ask."},
  5:{miri:"In MILO'S crate. I've fed that boy for ten years. Ask him. I can't.",noni:"June talks about nothing but the party! You'll come, won't you? Bring the camera. Or don't. Up to you."},
  6:{dot:"Mr. Holt reported a lost watch. He cried. Over a watch. I wrote down 'cried'.",noni:"Have you seen my watch? It's just a watch. Have you seen it?"},
  7:{noni:"I was home that night. I told you. Why does everyone keep asking me that?",fennel:"I have nothing to say. Write down the date."},
  8:{miri:"He sat at my table. Tell me who to feed and where to stand.",petunia:"I've closed the museum. For the first time in forty years. I'm coming with you.",pim:"Page two was an apology. I've been writing it for a year. Now I'll say it out loud.",dot:"Harbour closed. Road closed. That leaves the hill.",twins:"June: Don't hurt him. Theo: Just make him stop.",lou:"The parrot repeats what he hears. Last night he said: 'the bell, the bell'.",fennel:"You need the whole town? Give me nine minutes."},
  9:{moss:"Go. We're right behind you.",fennel:"RUN, sweetheart!",miri:"I'm not worried. Go.",zalman:"I'm listening for it.",dot:"Biscuit says faster.",petunia:"You may run. In here, today, you may run.",twins:"June: Please hurry. Theo: And be nice to him.",lou:"She'd have photographed this.",pim:"The ribbon can wait."}},
 end:{moss:"I finished the boat. It's called Thursday.",fennel:"I have nothing to add. It was PERFECT. I'll add one thing.",miri:"It's good today. The fish. All of it.",zalman:"I heard it ring. All the way down here.",dot:"Case closed. Biscuit signed it.",petunia:"The archive is open. To everyone. Wipe your feet.",twins:"June: Dad's making breakfast. Theo: He burned it. It was really good.",noni:"I came to say good morning. That's all. I don't need anything.",lou:"All nine clocks started. It's very loud. I'm staying.",pim:"I said sorry. Then I cut the ribbon. In that order."},
 claire:["Take a pear. They bruise if nobody holds them.","March, if she waits that long. She kicks when Simon's watch ticks."],
 chapters:[
  {rumour:"Her cup is still by the sink. Her box isn't where she left it.",
   walk:{intro:['bokeh',"Nora's path. She did it every morning. I did it once."],
    st:[{t:'memory',line:"She always slowed down here. She said the first five minutes are for grumbling. After that, you see things."},
        {t:'task',one:1,task:'plant',line:"Nora had a favourite tree. She said everyone should. Pick one on your street and show me."}],
    end:['bokeh',"Look at the corner of your picture. That's paper. That's Nora's handwriting. Somebody dropped a page while running."]},
   clear:["Someone was in the house","The pages didn't fall out. Someone took them, in a hurry. And moved my bowl. Now it's personal."],
   next:"Bokeh: Someone saw a man at Nora's grave at midnight. Old Silas lives right next to it."},
  {rumour:"Someone was at Nora's grave at midnight. Silas lives right there, and he has a key to this house.",
   start:"The camera has a second click. HIDDEN. It shows what somebody covered up.",
   walk:{intro:['dot',"Walk the path to the cemetery. Eyes on the ground. Biscuit starts, you finish."],
    st:[{t:'call',npc:'zalman',line:"It's Silas. If you pass flowers, don't pick them. Tell me the colour.",replies:[["Yellow.","Good. She'd have said yellow."],["No flowers here.","Then remember the place. Something should grow there."]]},
        {t:'find',one:1,lens:'hidden',clue:'footprints',hint:"Hidden Lens. Photograph the ground in front of you."}],
    end:['bokeh',"Running shoes. Big ones. Silas owns one pair of shoes, and they're older than you."]},
   clear:["The first shard","It was in the music box the whole time. It hums when you hold it. One. Four to go."],
   next:"Bokeh: The museum has the newspapers from 1956. The museum also has Agnes."},
  {rumour:"A window at the museum was open this morning. Agnes hasn't left it since.",
   walk:{intro:['petunia',"You want the past? Then sit still for once. It doesn't come to people who hurry."],
    st:[{t:'call',npc:'twins',line:"June: Hi, it's June. Theo: And Theo. June: Is it true you live with a cat that talks?",replies:[["He complains, mostly.","Theo: I KNEW it. June: You didn't know it."],["Who told you that?","June: Nora. She said only good listeners hear him."]]},
        {t:'task',one:1,task:'seat',line:"Agnes says every town has a bench that heard everything. Find a place to sit, and photograph it."}],
    end:['zalman',"1956. I was twenty-six, Nora was ten. Everyone grabbed at once. We both heard it crack. Nobody ever said 'it was me'."]},
   clear:["Silas is innocent","He wasn't sneaking around. He was bringing flowers to his oldest friend. He just didn't want to be thanked."],
   next:"Bokeh: Things are disappearing. Only old things. Only from 1956."},
  {rumour:"Martha's tin is gone. Agnes's lamp is gone. And a man with a parrot just opened an antique shop.",
   walk:{intro:['lou',"The Echo Lens sees what a place remembers. Be polite. Some places remember a lot."],
    st:[{t:'call',npc:'fennel',line:"It's Rosie! He bought a spoon from me. ONE spoon. From 1956. Who needs one spoon?",replies:[["Someone with soup.","Don't be funny, I'm investigating!"],["Did he pay for it?","He did. Too much. That's what thieves would do! Or nice people."]]},
        {t:'find',one:1,lens:'echo',clue:'echo56',hint:"Echo Lens. Photograph the street behind you, where you came from."}],
    end:['bokeh',"Five sparks, five old things. That's why somebody is stealing junk. It isn't junk."]},
   clear:["Somebody knows","The thief knows the shards hide inside objects. So does Mr. Wren. So does the Mayor, with his list."],
   next:"Bokeh: The Mayor is in town today. He comes once a week and blames the boat."},
  {rumour:"The Mayor is buying everything from 1956. His grandfather was the first one to grab the stone.",
   walk:{intro:['pim',"Go on, walk. Look around. You'll find I am a perfectly normal mayor."],
    st:[{t:'call',npc:'lou',line:"Wren here. I have a compass of Nora's. It never points north. It points at whatever she'd lost.",replies:[["Why did you keep it?","She said: until my grandchild comes asking."],["What does it point at now?","At you. It's rather sweet."]]},
        {t:'task',one:1,task:'wheels',line:"The Mayor's crates left on a cart. Photograph something with wheels. Let's see who moves things around here."}],
    end:['pim',"Fine! My grandfather broke it. I wanted to buy it all back and say sorry. I kept the receipts. Thieves don't keep receipts."]},
   clear:["The second shard","It was in Nora's compass. The Mayor isn't a thief. He's embarrassed. It looks the same from outside."],
   next:"Bokeh: It's June's birthday. Everyone's invited to the Holt house. I'm staying home. I'm busy."},
  {rumour:"Martha's tin turned up. In Milo's crate. Milo. And it's June's birthday.",
   walk:{intro:['twins',"June: The party is yellow. Theo: Everything has to be yellow. June: That's the only rule."],
    st:[{t:'call',npc:'moss',line:"It's Milo. If somebody pays you, and you don't ask what for... is that bad?",replies:[["It depends. Who pays?","No name. Just very nice paper."],["Yes, Milo.","...Yeah. I thought so too."]]},
        {t:'task',one:1,task:'cup',line:"June wants yellow. A door, a sign, a leaf, anything. Photograph something yellow for her."}],
    end:['bokeh',"Nice present. Now look behind it. A pink light, by the Holts' shed. Pink is not on June's list."]},
   clear:["Milo was only the messenger","Someone pays him in envelopes. Thick paper. Rich paper. He's more upset about it than we are."],
   next:"Bokeh: Nora wrote that the camera gets stronger the more you walk. Soon it will see through things. Even through pockets."},
  {rumour:"The camera hums. Simon waved this morning, and his pocket watch lit up pink.",
   walk:{intro:['noni',"Going out? Lovely morning for it. Leave the camera at home for once, enjoy the view."],
    st:[{t:'call',npc:'twins',line:"Theo: We have it. June: We have it for TEN MINUTES. Theo: My hands are sweating.",replies:[["Are you two okay?","June: Yes. Theo: No. June: Yes."],["Hold it still.","Theo: I'm holding it with both hands."]]},
        {t:'find',one:1,lens:'hidden',clue:'watchglow',hint:"Hidden Lens. Theo is holding up the watch. Take the picture."}],
    end:['bokeh',"There it is. The third one. He's been carrying it for thirty years. No wonder he always finds a parking spot."]},
   clear:["The third shard","The lucky watch had a reason. Simon is looking for it everywhere. I've never seen him sweat before."],
   next:"Bokeh: Theo wants to tell you something. Theo never wants to tell anyone something."},
  {rumour:"Simon says he was asleep the night after the funeral. Theo says he wasn't.",
   walk:{intro:['dot',"Same path he took. A bit faster than usual. Your fast, not his."],
    st:[{t:'sprint',secs:45,line:"Forty-five seconds, quicker than before. A fast walk counts."},
        {t:'find',one:1,lens:'echo',clue:'echorun',hint:"Echo Lens. This street remembers that night. Take the picture."}],
    end:['bokeh',"Red shoes. That's Simon, running to our house. He brought us soup that week. I ate it."]},
   clear:["It was Simon","Nora's pages were in his shed. She'd written about a lonely boy who found a watch, and never let go of it."],
   next:"Bokeh: You're going to talk to him, aren't you. Nicely. Because you're nice. I don't like it."},
  {rumour:"The house was broken into again. All three shards are gone. So is Simon.",
   walk:{intro:['moss',"I knocked on every door. They're all coming. Even Agnes. She brought a flashlight and a list."],
    st:[{t:'call',npc:'pim',line:"Mayor Crane. He's going up the hill, to the founders' bell. My knees say you should go first.",replies:[["We'll meet you up there.","I'll be the one breathing loudly."],["Bring the ribbon.","I always bring the ribbon."]]},
        {t:'sprint',secs:45,line:"He has a head start. Forty-five seconds, as fast as feels good."}],
    end:['zalman',"There's the bell. Nora and I climbed it once. She got there first. Go on."]},
   clear:["The whole town is out","For seventy years nobody here stood in the same place at the same time. Look at them."],
   next:"Bokeh: Last one. Shoes tied? Water? I'm coming with you. Don't make a big thing out of it."},
  {rumour:"Everyone is outside. Simon is on the hill.",
   walk:{intro:['bokeh',"I'm a cat. I don't run. Today I run."],
    st:[{t:'sprint',secs:45,line:"There he is! Forty-five seconds!"},
        {t:'call',npc:'noni',line:"Go home! You have a whole town! I only have this!",replies:[["You have June and Theo.","...Don't."],["You don't need it, Simon.","You don't know who I was without it."]]},
        {t:'sprint',secs:60,line:"One minute. The bell is right there. At your own pace, but don't stop."}],
    end:['bokeh',"We're here. The bell. And he's right behind us."]},
   clear:["The Lumen Stone",""],next:null}],
 clues:{
  page:"Nora's handwriting. Torn fast, dropped faster.",
  footprints:"Running shoes, size eleven. At the grave, at midnight.",
  clipping:"FOUNDERS' DAY ENDS IN CHAOS. In the photo: Nora, ten, and Silas, twenty-six.",
  echo56:"1956. Five sparks, flying into five ordinary things.",
  list:"Everything from 1956 the Mayor wants to buy. Half of it is already stolen.",
  pinkglow:"A pink light behind the Holts' shed.",
  watchglow:"Found in the creek in 1996. There's a shard inside.",
  echorun:"The night after the funeral. Simon, in red shoes, running to Nora's house.",
  pages:"Nora's missing pages. She wrote about a boy, a creek and a watch."},
 ending:[
  ['bokeh',"The bell. It's humming. The fourth shard is inside."],
  ['noni',"Please. Give it to me. Without them I'm nobody."],
  ['bokeh',"He pulls. You pull. The camera falls."],
  ['bokeh',"And there, in the broken lens, a light. The fifth one. Nora put it in your hands on the first day."],
  ['twins',"June: Dad. Stop. Theo: We liked you before the watch."],
  ['noni',"You didn't know me before the watch. I ate lunch alone for four years. Then I found it, and people said good morning."],
  ['twins',"Theo: Good morning, Dad."],
  ['noni',"...Here. All of them. I'm sorry. I'm sorry about Nora's house. I'm sorry about all of it."],
  ['bokeh',"Nobody grabbed this time. Everybody put a hand under it, and you set it down."],
  ['bokeh',"First Martha's roof. Then the flowers. Then all of it at once. So that's what colour my bowl is."],
  ['grandma',"If you're reading this, it's home.\n\nI knew it would be you. Not because you're special. Because you'd stop to look.\n\nFeed Bokeh. He's lying about the time.\n\nNora"]],
 gifts:{moss:"For me? I find things. Nobody ever GIVES me things.",fennel:"I'm telling everyone! After I've finished looking at it.",miri:"What's this for? ...Hm. Put it there. Carefully.",zalman:"Good hands made this. Thank you.",petunia:"This is not on any list. ...I'll start a list.",dot:"I have to check it for danger. It's not dangerous. It's nice.",twins:"June: Thank you! Theo: Is it for sharing? June: No.",noni:"You didn't have to do that. People usually want something.",lou:"I won't sell this one.",pim:"A gift! With no receipt! How exciting.",claire:"Oh. Nobody's brought me anything in weeks. Sit with me a minute."},
 roles:{moss:'Harbour office',fennel:"Hartley's General Store",miri:'The Smokehouse',zalman:'Canoe carver',dot:'Police, with Biscuit',petunia:'Lighthouse museum',twins:'The Holt kids',noni:'The Holt house',lou:"Wren's Curios",pim:'The Mayor',claire:'The market stall'},
 food:{muffin:['Smoked salmon',"Dot takes half. Biscuit takes the other half. Bokeh takes both."],pie:['Salmon chowder',"Milo and Silas won't ask for it. They'll finish it."],cocoa:['Hot berry tea',"For Agnes, Rosie and Mr. Wren. And for the Mayor, when he's nervous."]},
 favourite:{dot:'muffin',twins:'muffin',claire:'pie',moss:'pie',zalman:'pie',petunia:'cocoa',fennel:'cocoa',lou:'cocoa',pim:'cocoa',noni:'pie',miri:null},
 martha:"Food isn't for you. You already ate. It's for whoever you're going to see.",
 bokehFed:["Is that salmon? Put it down. Slowly. Now ask me something.","Finally. I was about to tell people you're a bad person."],
 asks:{r_round:"My shop window is boring. Photograph me something round? A lid, a wheel, a sign.",r_cup:"It's grey in here. Bring me a picture of something yellow. If you pass one.",r_wheels:"I'm building a cart for the boat. Can you photograph some wheels for me?",r_plant:"The museum has a whale and no plants. Photograph a tree. A calm one.",r_animal:"Biscuit lost his red ball. Photograph something red for him. He'll pretend it's the ball."},
 fixes:{flowers:"This square used to have flowers. Imagine it. I do, every day, out loud.",stalls:"I want to sell fish out here, like my mother. The stalls are falling apart.",lamps:"Three lamps out of twelve are working. That's not a square, that's a hiding place.",bridge:"The bridge needs new boards. I have boards. I need help. I have cookies too.",stage:"When the stone comes home, it needs something to stand on. I drew it. Eleven times."},
 early:{
  "Every pin is somebody who saw a man running at midnight. The pins make a line. From the big house on the cliff, all the way to ours.":"Pins and string. Dot says it's not finished. She says that about lunch, too.",
  "A running man, a moon, a clock, a muddy shoe. They've seen him too. They just haven't told anyone.":"A detective wall. Suspect number one is me. There's a drawing. It's not flattering.",
  "Running shoes. Still muddy. Everything else in this house has been wiped twice.":"Shoes, in a row, by size. Even the slippers.",
  "Two plaster shoes. Size eleven. Silas is a size eight. She measured him while he was asleep.":"Two plaster shoes. Size eleven. No name yet. She has measured almost everyone.",
  "The shed. Running shoes by the door. Red ones. Big ones.":"A shed. Very tidy. Who irons a tarp?",
  "Everybody is smiling. Simon is the only one looking at his watch.":"Everybody is smiling. It's a lot of teeth."},
 places:{cafe:["A café. Nora took three sugars and lied about it.","Smells warm. Keep walking. Or don't. I won't tell."],bakery:["Fresh bread. The town doesn't have a bakery. I bring this up often.","Slow down here. For the smell."],bus_stop:["Everyone here is waiting. You're the only one already going.","A bus stop. We don't have one. We have Milo."],library:["Agnes would like it here. She'd fix one shelf and leave.","All those books, and nobody's napping on them."],park:["Grass. Nora would have stopped. You don't have to. But look.","There's a very proud pigeon here somewhere."],school:["Kids see everything. Ask June. Ask Theo. Don't ask them together.","A school. Lots of small, fast people."]}
};
// ===== putting it into the game =====
(()=>{const X=SCRIPT,one=a=>a[Math.floor(Math.random()*a.length)];
 OPENING.splice(0,99,...X.opening.map(([s,t])=>({s,t})));X.diary.forEach((t,i)=>DIARY[i][1]=t);DIARY[4][1]=X.diaryEnd;
 Object.assign(CONVOS,X.convos);WHYTALK.splice(0,9,...X.why);BOKEH_BENCH_STORIES.splice(0,99,...X.nora);
 X.chapters.forEach((c,i)=>{const C=CHAPTERS[i],w=C.walks[0];C.rumour=c.rumour;if(c.start&&C.start)C.start.line=c.start;w.intro=c.walk.intro;w.stations=c.walk.st;w.end=c.walk.end;C.clear.title=c.clear[0];C.clear.text=c.clear[1];if(c.next)C.clear.next=c.next});
 for(const k in X.clues)if(CLUES[k])CLUES[k].desc=X.clues[k];
 ENDING.splice(0,99,...X.ending);
 for(const k in X.gifts)GIFT_LINES[k]=[X.gifts[k]];for(const k in X.roles)if(NPCS[k])NPCS[k].role=X.roles[k];SHOP_FOOD.forEach(f=>{f.name=X.food[f.id][0];f.desc=X.food[f.id][1]});
 Object.assign(REQ_ASK,X.asks);Object.assign(REP_ASK,X.fixes);Object.assign(PLACE_LINES,X.places);for(const k in X.small)BANTER[k]=X.small[k];
 // Milo waits in front of his office, not at your door
 const M=NPC_AT.find(n=>n.id==='moss');if(M)M.at=[-8.6,-5.6];
 // no part in the story right now? One line, one answer
 const pick1=id=>S.end&&X.end[id]?X.end[id]:S.ch===0&&!S.q.milo1&&X.first[id]?X.first[id]:(X.stage[S.ch]||{})[id]||one(X.small[id]||(id==='claire'?X.claire:['Hm.']));
 const bestGift=id=>{const g=giftsOwned();return g.find(i=>i.id===X.favourite[id])||g.find(i=>!SHOP_FOOD.includes(i))||g[0]};
 const base=talk;talk=function(id){const q=curQuests().find(q=>q.t==='talk'&&q.npc===id&&!S.q[q.id]);const wait=S.ch===0&&!S.q.milo1&&X.first[id];if(id==='bokeh'||q&&CONVOS[q.id]&&!wait)return base(id);
  S.talks++;S.met=S.met||{};S.met[id]=1;const day=new Date().toISOString().slice(0,10);if(S.frDay[id]!==day){S.frDay[id]=day;addFr(id,2)}
  const early=S.ch===0&&!S.q.rosie1,w=curWalk(),walk=!early&&w&&w.intro[0]===id&&!S.end,ask=early?null:pendingAsk(id),gift=early?null:bestGift(id);
  const show=(t,rs)=>{modal(`<div class="panel talk"><div class="mh"><div style="flex:1"><h2>${NPCS[id].name}</h2>${heartsHTML(id)}</div>${sayBtn(id,t)}</div><p style="font-size:18px">${t}</p><div class="replies">${rs.map((r,k)=>`<button class="reply" data-k="${k}">${r[0]}</button>`).join('')}</div></div>`);speak(id,t);$$('#mIn .reply').forEach(b=>b.onclick=()=>{snd('tap');stopSpeak();rs[+b.dataset.k][1]()})};
  const bye=()=>{closeModal();setTimeout(checkStage,400)},rs=[];
  if(walk)rs.push(["Let's walk",()=>{closeModal();openWalkCard()}]);
  if(ask)rs.push(["Need a hand?",()=>{S.asked[ask.k]=1;save();show(ask.line,[["I'm on it",bye]])}]);
  else if(gift)rs.push([`I brought you ${/^(Hot|Smoked|Salmon|Flowers)/.test(gift.name)?gift.name.toLowerCase():'something'}`,()=>{S.inv[gift.id]--;const fav=X.favourite[id]===gift.id||gift.id==='g_book'&&id==='petunia';addFr(id,fav?8:4);save();show(GIFT_LINES[id][0],[["You're welcome",bye]])}]);
  rs.push(["See you",bye]);show(walk?w.intro[1]:pick1(id),rs)};
})();
