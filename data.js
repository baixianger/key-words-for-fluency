// Key Words for Fluency — Pre-Intermediate
// George Woolard (Thomson ELT, 2005)
// Content extracted from PDF + structured for interactive learning

const SECTIONS = [
{
  id:1, title:"Your House", emoji:"🏠", color:"#58CC02",
  words:[
    { word:"house",
      collocations:{
        "Verb + house":["build a house","live in a house","share a house","demolish a house","renovate a house","break into a house","move house"],
        "Common expressions":["stay at someone's house","pass someone's house","lock yourself out of the house"]
      },
      fills:[
        {s:"My son is at university. He ___ a house with five other students.",opts:["shares","builds","locks","rents"],a:"shares"},
        {s:"___ house can be very stressful for some people.",opts:["Moving","Building","Sharing","Renovating"],a:"Moving"},
        {s:"Somebody ___ into our house last night and stole the TV.",opts:["broke","moved","built","passed"],a:"broke"},
        {s:"We like buying really old houses and ___ them.",opts:["renovating","demolishing","sharing","locking"],a:"renovating"}
      ],
      match:{pairs:[
        ["We've lived in","the same house for over thirty years."],
        ["If you're ever passing our house,","why don't you drop in for a cup of tea?"],
        ["I locked myself out of the house and","I had to climb in the bedroom window."],
        ["If you can't find a room in a hotel,","you're welcome to stay at our house."]
      ]}
    },
    { word:"stairs",
      collocations:{
        "Verb + stairs":["use / take the stairs","climb the stairs","run up / down the stairs","fall down the stairs","carry something up the stairs"],
        "Common expressions":["a flight of stairs","the top / bottom of the stairs"]
      },
      fills:[
        {s:"Shall we ___ the stairs or take the lift?",opts:["take","climb","run","carry"],a:"take"},
        {s:"I wish the children would stop ___ up and down the stairs.",opts:["running","climbing","falling","carrying"],a:"running"},
        {s:"Unfortunately, I ___ down the stairs and broke my arm.",opts:["fell","ran","climbed","carried"],a:"fell"},
        {s:"My grandmother finds it difficult to ___ the stairs. She's 80.",opts:["climb","take","run up","fall down"],a:"climb"}
      ],
      match:{pairs:[
        ["The lift was broken, so we had to walk up","four flights of stairs."],
        ["I was out of breath when I reached","the top of the stairs."],
        ["She picked up the child and carried him","up the stairs."],
        ["My bags were heavy, so I left them","at the bottom of the stairs."]
      ]}
    },
    { word:"room",
      collocations:{
        "Verb + room":["share a room","tidy your room","let out rooms"],
        "Common expressions":["a bright / comfortable room","the spare room","a single / twin / double room","the room is crowded","a waiting room"]
      },
      fills:[
        {s:"Brian promised that he would ___ his room, but left it in a mess.",opts:["tidy","share","let out","book"],a:"tidy"},
        {s:"I used to ___ a room with my sister when I was young.",opts:["share","tidy","let out","book"],a:"share"},
        {s:"My aunt has a large house. She ___ out one of the rooms to a student.",opts:["lets","tidies","shares","books"],a:"lets"},
        {s:"I'd like to book a ___ room with a balcony and a sea view, please.",opts:["double","spare","waiting","bright"],a:"double"}
      ],
      match:{pairs:[
        ["If Anne decides to stay the night,","she can sleep in the spare room."],
        ["My sister's room is always tidy,","but mine is always in a mess."],
        ["I could clearly hear the television","in the next room."],
        ["The kitchen is a very bright room.","It gets the sun most of the day."]
      ]}
    },
    { word:"floor",
      collocations:{
        "Verb + floor":["mop the floor","sweep the floor","scrub the floor","cover the floor"],
        "Common expressions":["lie on the floor","sleep on the floor","slip on the floor","spill something on the floor"]
      },
      fills:[
        {s:"She picked up a brush and ___ the floor.",opts:["swept","mopped","scrubbed","covered"],a:"swept"},
        {s:"Keep out of the kitchen. I've just finished ___ the floor.",opts:["mopping","sweeping","scrubbing","covering"],a:"mopping"},
        {s:"I got down on my hands and knees and ___ the floor clean.",opts:["scrubbed","mopped","swept","covered"],a:"scrubbed"},
        {s:"We ___ the floor with newspapers before we started painting.",opts:["covered","swept","mopped","scrubbed"],a:"covered"}
      ],
      match:{pairs:[
        ["Do you have a cloth?","I've just spilt some tea on the floor."],
        ["We took the books down from the shelf and","piled them on the floor."],
        ["There weren't enough beds, so some people","had to sleep on the floor."],
        ["Be careful — the floor is wet.","I've just mopped it."]
      ]}
    },
    { word:"wall",
      collocations:{
        "Common expressions":["cover a wall with pictures","hang a painting on the wall","push a chair against the wall","paint a wall","a high / low wall"]
      },
      fills:[
        {s:"She ___ a painting on the wall above the fireplace.",opts:["hung","covered","pushed","painted"],a:"hung"},
        {s:"We ___ the wall with family photographs.",opts:["covered","hung","pushed","painted"],a:"covered"},
        {s:"I moved the desk and ___ it against the wall.",opts:["pushed","covered","hung","painted"],a:"pushed"},
        {s:"We decided to ___ the bedroom walls a pale blue colour.",opts:["paint","cover","push","hang"],a:"paint"}
      ],
      match:{pairs:[
        ["She hung a large mirror","on the wall opposite the door."],
        ["He leaned against the wall","and waited for the bus."],
        ["The children drew pictures","all over the bedroom wall."],
        ["They built a high wall","around the prison."]
      ]}
    },
    { word:"door",
      collocations:{
        "Verb + door":["open the door","close / shut the door","slam the door","lock the door","knock on the door"],
        "Common expressions":["hold the door open","the door leads to the kitchen","enter by the front door","There's someone at the door"]
      },
      fills:[
        {s:"Could you ___ the door? There's a draught.",opts:["close","slam","lock","knock"],a:"close"},
        {s:"Please remember to ___ the front door before you go to bed.",opts:["lock","close","slam","knock"],a:"lock"},
        {s:"The firemen had to ___ down the front door of the flat to get in.",opts:["break","lock","close","knock"],a:"break"},
        {s:"I always ___ on my son's bedroom door before going in.",opts:["knock","close","lock","slam"],a:"knock"}
      ],
      match:{pairs:[
        ["There's someone at the door.","Could you go and see who it is?"],
        ["He was so angry that he","slammed the door and left."],
        ["Hold the door open, please.","I've got my hands full."],
        ["The back door leads to","the garden."]
      ]}
    },
    { word:"window",
      collocations:{
        "Common expressions":["open / close a window","look through a window","the view from the window","the sun shines through the window","see your reflection in the window"]
      },
      fills:[
        {s:"It's quite hot in here. Do you mind if I ___ a window?",opts:["open","close","look through","clean"],a:"open"},
        {s:"The windows in the kitchen always ___ up when I'm cooking.",opts:["steam","open","close","clean"],a:"steam"},
        {s:"I looked through all the ___ of the house, but there was nobody at home.",opts:["windows","doors","walls","floors"],a:"windows"},
        {s:"The early morning sun was shining ___ the kitchen window.",opts:["through","at","from","over"],a:"through"}
      ],
      match:{pairs:[
        ["As I was passing the shop I saw","my reflection in the shop window."],
        ["I looked through the window","but there was nobody at home."],
        ["We had a wonderful view","from our bedroom window."],
        ["The sun shines through the windows","and makes the room very warm."]
      ]}
    },
    { word:"heating",
      collocations:{
        "Verb + heating":["turn the heating on / off","install central heating","the heating can break down","set the heating to come on at 5"]
      },
      fills:[
        {s:"It won't take long for the room to warm up once we ___ the heating on.",opts:["turn","install","set","break"],a:"turn"},
        {s:"The heating ___ down two days ago. We're waiting for an engineer.",opts:["broke","turned","installed","set"],a:"broke"},
        {s:"What kind of ___ does your flat have? Mine only has electric fires.",opts:["heating","warming","cooling","air"],a:"heating"},
        {s:"We had central heating ___ when we moved in.",opts:["installed","turned on","broken","set"],a:"installed"}
      ],
      match:{pairs:[
        ["The heating broke down","and we had no hot water for a week."],
        ["Can you turn the heating down?","It's really hot in here."],
        ["We set the heating to come on","at six in the morning."],
        ["We had central heating installed","when we first moved in."]
      ]}
    }
  ]
},

{
  id:2, title:"Rooms & Furniture", emoji:"🛋️", color:"#1CB0F6",
  words:[
    { word:"table",
      collocations:{
        "Verb + table (home)":["sit at a table","leave the table","lay / set the table","clear the table"],
        "Verb + table (restaurant)":["book a table","manage to get a table","be shown to your table"],
        "Common expressions":["reach across the table","sit round the table","a coffee table"]
      },
      fills:[
        {s:"Roberta, would you ___ the table while I cook breakfast?",opts:["lay","clear","book","leave"],a:"lay"},
        {s:"My father always sits at the ___ of the table when we're eating.",opts:["top","bottom","side","end"],a:"top"},
        {s:"Yuan, could you ___ the table and put the dirty dishes in the sink?",opts:["clear","lay","book","set"],a:"clear"},
        {s:"Hello. I'd like to ___ a table for four, please. Around 8.30.",opts:["book","get","set","clear"],a:"book"}
      ],
      match:{pairs:[
        ["I've set a place for you","at the table next to Michael."],
        ["We'll easily get eight people","round the dining table for Christmas."],
        ["I knocked over a glass while","reaching across the table for the salt."],
        ["When we arrived at the restaurant,","we were shown to our table."]
      ]}
    },
    { word:"drawer",
      collocations:{
        "Common expressions":["open a drawer","lock a drawer","look in a drawer","the top / bottom drawer","at the back of the drawer","the drawer is stiff"]
      },
      fills:[
        {s:"I've ___ in all the drawers but I can't find my passport anywhere.",opts:["looked","opened","locked","searched"],a:"looked"},
        {s:"We keep the scissors in the ___ drawer where our son can't reach them.",opts:["top","bottom","middle","back"],a:"top"},
        {s:"I'm having trouble opening this drawer — it's very ___. Can you try?",opts:["stiff","locked","deep","small"],a:"stiff"},
        {s:"He ___ the drawer of his desk and took out some writing paper.",opts:["opened","locked","looked in","closed"],a:"opened"}
      ],
      match:{pairs:[
        ["My mother found her wedding ring","at the back of a drawer."],
        ["I keep my passport","in the top drawer of my desk."],
        ["She locked the drawer","and put the key in her bag."],
        ["I looked in all the drawers","but I couldn't find the scissors."]
      ]}
    },
    { word:"chair",
      collocations:{
        "Common expressions":["sit in a chair","lean back in your chair","push back your chair","get up from your chair","fall off your chair","flop into a chair"]
      },
      fills:[
        {s:"I put my feet up, leaned ___ in my chair and tried to relax.",opts:["back","forward","off","into"],a:"back"},
        {s:"He just got up ___ his chair and left without saying a word!",opts:["from","off","in","back"],a:"from"},
        {s:"At the end of the meal he pushed ___ his chair and got up to speak.",opts:["back","off","from","into"],a:"back"},
        {s:"I was so tired I just dropped my bags and flopped ___ the nearest chair.",opts:["into","off","from","back in"],a:"into"}
      ],
      match:{pairs:[
        ["He fell off his chair","because he was laughing so much."],
        ["She leaned back in her chair","and closed her eyes."],
        ["I'm so tired, I just want to","flop into a chair."],
        ["He pushed back his chair","and stood up."]
      ]}
    },
    { word:"bed",
      collocations:{
        "Verb + bed":["go to bed","get into bed","get out of bed","make the bed","stay in bed"],
        "Adjective + bed":["a single / double bed","bunk beds","a soft / hard bed","a spare bed"]
      },
      fills:[
        {s:"I didn't get up. I just lay on my ___ and read all morning.",opts:["bed","chair","floor","sofa"],a:"bed"},
        {s:"The bed's too ___ for me. I prefer a very hard mattress.",opts:["soft","big","small","high"],a:"soft"},
        {s:"When I was a boy, my brother and I had bunk ___ — I slept on top.",opts:["beds","chairs","rooms","floors"],a:"beds"},
        {s:"She ___ the children to bed and came back downstairs.",opts:["put","took","carried","sent"],a:"put"}
      ],
      match:{pairs:[
        ["I'm exhausted. I'm going","to bed early tonight."],
        ["She didn't feel well, so she","stayed in bed all day."],
        ["Could you make the spare","bed for our guests?"],
        ["He got out of bed","and went to make some tea."]
      ]}
    },
    { word:"bath / shower",
      collocations:{
        "Verb + bath / shower":["have / take a bath / shower","get into the bath","run a bath","turn on / off the shower"],
        "Adjective + bath / shower":["a hot bath","a long bath","a quick shower","a cold shower"]
      },
      fills:[
        {s:"How often do you ___ a bath?",opts:["have","run","take","get into"],a:"have"},
        {s:"I'll be home in twenty minutes. Could you ___ a bath for me?",opts:["run","have","get into","fill"],a:"run"},
        {s:"He has a ___ shower every morning to wake himself up.",opts:["cold","hot","quick","long"],a:"cold"},
        {s:"I turned off the ___ and reached for a towel.",opts:["shower","bath","tap","heater"],a:"shower"}
      ],
      match:{pairs:[
        ["I had a long, hot bath","after the game to soothe my muscles."],
        ["There's nothing I like better","than a long bath."],
        ["I love a quick shower","when I get back from work."],
        ["The bath overflowed","and water poured onto the floor."]
      ]}
    },
    { word:"mirror",
      collocations:{
        "Verb + mirror":["look in the mirror","stand in front of the mirror","break a mirror"],
        "Adjective + mirror":["a full-length mirror","a large / small mirror","the bathroom mirror","the hall mirror"]
      },
      fills:[
        {s:"She spent ten minutes ___ in the mirror before going out.",opts:["looking","standing","breaking","checking"],a:"looking"},
        {s:"They say you get seven years' bad luck if you ___ a mirror.",opts:["break","crack","drop","lose"],a:"break"},
        {s:"There was a ___ mirror on the back of the wardrobe door.",opts:["full-length","small","broken","hall"],a:"full-length"},
        {s:"He stood in ___ of the mirror and adjusted his tie.",opts:["front","back","side","top"],a:"front"}
      ],
      match:{pairs:[
        ["She checked her appearance","in the hall mirror."],
        ["He looked at himself","in the bathroom mirror."],
        ["There was a crack","in the bathroom mirror."],
        ["She caught a glimpse of herself","in the mirror as she passed."]
      ]}
    }
  ]
},

{
  id:3, title:"In the Kitchen", emoji:"🍳", color:"#FF9600",
  words:[
    { word:"cooker / oven",
      collocations:{
        "Verb + cooker":["turn the cooker on / off","leave the cooker on","put a pot on the cooker"],
        "Verb + oven":["put something in the oven","remove something from the oven","turn the oven to 200°C"]
      },
      fills:[
        {s:"Hang on — I think I've left the ___ on. I'll go and turn it off.",opts:["cooker","fridge","kettle","oven"],a:"cooker"},
        {s:"___ the oven on low, and cook the casserole very slowly.",opts:["Turn","Put","Set","Leave"],a:"Turn"},
        {s:"Rub the chicken with garlic before putting it ___ the oven.",opts:["in","on","into","under"],a:"in"},
        {s:"Remove the cakes ___ the oven, and allow them to cool before eating.",opts:["from","off","out","away"],a:"from"}
      ],
      match:{pairs:[
        ["The milk will go off quickly","if you don't put it in the fridge."],
        ["Don't forget to chill","the wine in the fridge."],
        ["Spoon the extra sauce into a jar and","keep it in the fridge."],
        ["The meat should keep for","a couple of days in the fridge."]
      ]}
    },
    { word:"kettle",
      collocations:{
        "Verb + kettle":["switch on / off the kettle","fill the kettle","boil the kettle"]
      },
      fills:[
        {s:"Could you ___ the kettle on and make some tea?",opts:["put","switch","fill","boil"],a:"put"},
        {s:"___ the kettle and wait for it to boil before making the tea.",opts:["Fill","Switch on","Boil","Put"],a:"Fill"},
        {s:"The kettle has just ___. Do you want tea or coffee?",opts:["boiled","filled","switched","put on"],a:"boiled"},
        {s:"I ___ the kettle off because there was no one in the kitchen.",opts:["switched","filled","boiled","put"],a:"switched"}
      ],
      match:{pairs:[
        ["I'll put the kettle on","and we can have a cup of tea."],
        ["Could you fill the kettle?","I'm making coffee."],
        ["The kettle has boiled.","Shall I make the tea?"],
        ["Don't forget to switch off the kettle","when you've finished."]
      ]}
    },
    { word:"fridge / freezer",
      collocations:{
        "Verb + fridge":["put something in the fridge","keep something in the fridge","chill wine in the fridge"],
        "Verb + freezer":["take something out of the freezer","put something in the freezer"]
      },
      fills:[
        {s:"That reminds me — I must ___ the chicken out of the freezer.",opts:["take","put","keep","chill"],a:"take"},
        {s:"Is it OK if I put my leftovers ___ the fridge?",opts:["in","into","on","at"],a:"in"},
        {s:"Could you put the wine in the fridge to ___?",opts:["chill","freeze","cool down","keep"],a:"chill"},
        {s:"The fish should ___ in the fridge for about 24 hours.",opts:["keep","stay","last","remain"],a:"keep"}
      ],
      match:{pairs:[
        ["Put the milk back","in the fridge."],
        ["I always keep medicines","in the fridge."],
        ["She took the ice cream","out of the freezer."],
        ["Could you put this in the freezer?","It needs to defrost overnight."]
      ]}
    },
    { word:"knife / fork / spoon",
      collocations:{
        "Verb":["hold your knife / fork / spoon","pick up / put down your knife","cut / slice meat with a knife","stir the soup with a spoon","beat eggs with a fork"],
        "Adjective + knife":["a sharp / blunt knife"],
        "Types of spoon":["a soup spoon","a teaspoon","a wooden spoon","a serving spoon"]
      },
      fills:[
        {s:"Peter! ___ your knife and fork down and wait until everyone is served.",opts:["Put","Hold","Pick up","Use"],a:"Put"},
        {s:"I can't peel the potatoes with this knife. It's far too ___.",opts:["blunt","sharp","small","heavy"],a:"blunt"},
        {s:"You'll need a ___ knife to cut your steak. It's very tough.",opts:["sharp","blunt","big","long"],a:"sharp"},
        {s:"Have you got a ___? I take sugar in my coffee.",opts:["teaspoon","spoon","fork","knife"],a:"teaspoon"}
      ],
      match:{pairs:[
        ["Stir the soup occasionally","with the wooden spoon."],
        ["Can you cut the melon in half","with the kitchen knife, please?"],
        ["I tried to pick the peas up with my fork","but they kept falling off."],
        ["Beat the eggs and flour with a fork","until the mixture is smooth."]
      ]}
    },
    { word:"dishwasher",
      collocations:{
        "Verb + dishwasher":["load the dishwasher","empty the dishwasher","run the dishwasher","stack plates in the dishwasher"]
      },
      fills:[
        {s:"You'll have to ___ the dishwasher before you can put the dirty plates in.",opts:["empty","load","run","stack"],a:"empty"},
        {s:"Don't leave dirty dishes on the counter — ___ them in the dishwasher.",opts:["put","stack","load","run"],a:"put"},
        {s:"I've just ___ the dishwasher. There should be clean plates now.",opts:["run","loaded","emptied","stacked"],a:"run"},
        {s:"She ___ the dishwasher and turned it on before going to bed.",opts:["loaded","emptied","ran","stacked"],a:"loaded"}
      ],
      match:{pairs:[
        ["Could you empty the dishwasher?","It's finished its cycle."],
        ["Stack the dirty dishes","in the dishwasher."],
        ["I'll run the dishwasher","when it's full."],
        ["She loaded the dishwasher","after dinner."]
      ]}
    }
  ]
},

{
  id:4, title:"Animals & Plants", emoji:"🌿", color:"#58CC02",
  words:[
    { word:"cat",
      collocations:{
        "Verb + cat":["feed the cat","stroke the cat","chase a cat","look after the cat"],
        "Common expressions":["the cat scratches","the cat meows / purrs","the cat catches mice","the cat gave birth to kittens"]
      },
      fills:[
        {s:"I came home from work to find that my cat had ___ six kittens!",opts:["had","made","produced","given"],a:"had"},
        {s:"The cat ___ another mouse last night. That's why it was purring so loudly!",opts:["caught","chased","killed","found"],a:"caught"},
        {s:"My brother says he'll ___ the cat while we're away.",opts:["look after","feed","stroke","chase"],a:"look after"},
        {s:"She sat on the sofa, ___ her cat and watching television.",opts:["stroking","feeding","chasing","holding"],a:"stroking"}
      ],
      match:{pairs:[
        ["The cat scratched me","when I tried to pick it up."],
        ["She's gone to feed","the neighbour's cat."],
        ["The cat was purring","and rubbing against my leg."],
        ["My cat catches mice","and leaves them on the doorstep."]
      ]}
    },
    { word:"dog",
      collocations:{
        "Verb + dog":["take the dog for a walk","feed the dog","walk the dog","train a dog"],
        "Common expressions":["the dog barks","set your dog on someone","'Beware of the Dog'","a dog bites"]
      },
      fills:[
        {s:"I was ___ by a dog, and had to go to my doctor for a tetanus injection.",opts:["bitten","attacked","chased","scratched"],a:"bitten"},
        {s:"Have you ___ the dog yet? There's a tin of dog food in the cupboard.",opts:["fed","walked","trained","taken"],a:"fed"},
        {s:"The dog next door keeps trying to ___ my cat, but it never manages to catch it.",opts:["chase","bite","bark at","attack"],a:"chase"},
        {s:"Could you take the dog ___ a walk this afternoon?",opts:["for","on","to","in"],a:"for"}
      ],
      match:{pairs:[
        ["If you don't leave now,","I'll set my dog on you."],
        ["The sign on the gate said,","'Beware of the Dog'."],
        ["The dog barked","every time someone came to the door."],
        ["Would you mind taking the dog","for a walk, please?"]
      ]}
    },
    { word:"bird",
      collocations:{
        "Common expressions":["a bird sings / tweets","a bird flies","a bird migrates","feed the birds","a bird of prey","a rare / common bird"]
      },
      fills:[
        {s:"Many different species of bird ___ from Europe to Africa for the winter.",opts:["migrate","fly","travel","move"],a:"migrate"},
        {s:"As we got closer, the bird spread its wings and ___ away.",opts:["flew","ran","jumped","escaped"],a:"flew"},
        {s:"I like to go out in the morning and ___ the birds in the garden.",opts:["feed","watch","hear","find"],a:"feed"},
        {s:"We could hear birds ___ in the trees outside.",opts:["singing","flying","migrating","nesting"],a:"singing"}
      ],
      match:{pairs:[
        ["The birds were singing","in the trees outside."],
        ["Many birds migrate south","for the winter."],
        ["She feeds the birds","every morning in the garden."],
        ["Eagles are birds of prey","that hunt small animals."]
      ]}
    },
    { word:"plant",
      collocations:{
        "Verb + plant":["water the plants","grow a plant","plant something","look after your plants"],
        "Common expressions":["a plant grows well","a tropical plant","a poisonous plant","a pot plant"]
      },
      fills:[
        {s:"Garlic is one plant which ___ well in a warm climate.",opts:["grows","lives","works","does"],a:"grows"},
        {s:"We're going abroad for two weeks. Could you ___ our plants while we're away?",opts:["water","grow","look after","plant"],a:"water"},
        {s:"Some ___ from which we get medicines are very poisonous.",opts:["plants","trees","flowers","crops"],a:"plants"},
        {s:"Climbing plants like ivy may look very nice, but they can damage ___.",opts:["buildings","walls","gardens","fences"],a:"buildings"}
      ],
      match:{pairs:[
        ["Climbing plants like ivy","can damage buildings."],
        ["Some plants from which we get medicines","are very poisonous."],
        ["She tends her plants","every morning."],
        ["This plant grows well","in warm, sunny conditions."]
      ]}
    },
    { word:"flower",
      collocations:{
        "Verb + flower":["pick a flower","arrange flowers","a flower grows / blooms","give someone flowers"],
        "Common expressions":["a bunch of flowers","a flower bed","wild flowers","a flower show"]
      },
      fills:[
        {s:"My boyfriend bent down and ___ a flower, then put it in my hair.",opts:["picked","grew","found","cut"],a:"picked"},
        {s:"Inside the church, women were ___ flowers in large vases.",opts:["arranging","picking","growing","placing"],a:"arranging"},
        {s:"If you give someone flowers, we say you give them a ___ of flowers.",opts:["bunch","set","group","pack"],a:"bunch"},
        {s:"The garden looked beautiful — the flower beds were full of ___ flowers.",opts:["wild","growing","fresh","new"],a:"wild"}
      ],
      match:{pairs:[
        ["He gave her a bunch","of red roses."],
        ["The flowers were arranged","beautifully in a vase."],
        ["Wild flowers grew","along the side of the road."],
        ["She picked flowers","from the garden."]
      ]}
    }
  ]
},

{
  id:5, title:"Sky & Weather", emoji:"⛅", color:"#CE82FF",
  words:[
    { word:"rain",
      collocations:{
        "Verb + rain":["get caught in the rain","take shelter from the rain","pour with rain","it starts / stops raining"],
        "Adjective + rain":["heavy / torrential / light rain"],
        "Noun + rain":["a drop of rain","a shower of rain","a break in the rain"]
      },
      fills:[
        {s:"I'm sure I felt a few ___ of rain on my face just now.",opts:["drops","showers","breaks","falls"],a:"drops"},
        {s:"The rain ___ against my bedroom window all night and kept me awake.",opts:["beat","fell","poured","dropped"],a:"beat"},
        {s:"Heavy rain is falling in Rome this morning and will ___ later to the north.",opts:["spread","move","travel","continue"],a:"spread"},
        {s:"Our barbecue was ruined by a heavy ___ of rain.",opts:["shower","drop","break","fall"],a:"shower"}
      ],
      match:{pairs:[
        ["I didn't need my umbrella as","the rain was very light."],
        ["I had to drive very slowly","through the torrential rain."],
        ["If it rains,","we'll take shelter under the trees."],
        ["We're in for more","heavy rain tomorrow."]
      ]}
    },
    { word:"wind",
      collocations:{
        "Verb + wind":["the wind blows","the wind rises / gets up","the wind drops / dies down","the wind whistles","the wind changes"]
      },
      fills:[
        {s:"I think we should wait till the wind ___ before we try to put up the tent.",opts:["drops","blows","rises","changes"],a:"drops"},
        {s:"You could hear the wind ___ through the small gaps in the windows.",opts:["whistling","blowing","dropping","changing"],a:"whistling"},
        {s:"The captain said that the ferry would be late because it was sailing ___ into a strong wind.",opts:["straight","directly","head","against"],a:"head"},
        {s:"The wind suddenly ___ and it started to get much colder.",opts:["got up","dropped","changed","blew"],a:"got up"}
      ],
      match:{pairs:[
        ["The wind was so strong","it blew off my hat."],
        ["The wind dropped","and the sea became calm."],
        ["We could hear the wind","whistling through the trees."],
        ["The wind changed direction","and we had to adjust the sails."]
      ]}
    },
    { word:"snow",
      collocations:{
        "Verb + snow":["snow falls","snow melts","snow drifts","snow lies on the ground","clear snow"],
        "Adjective + snow":["deep / heavy snow","fresh snow"],
        "Noun + of + snow":["a blanket of snow","a fall of snow","a flake of snow","a snowball","a snowflake"]
      },
      fills:[
        {s:"It took me over an hour to ___ the snow from my front door to the street.",opts:["clear","move","shift","remove"],a:"clear"},
        {s:"I don't think the snow will lie on the streets for very long. It's already starting to ___.",opts:["melt","clear","drop","fall"],a:"melt"},
        {s:"Snow had ___ against the garage door overnight and I couldn't push it open.",opts:["drifted","fallen","lain","melted"],a:"drifted"},
        {s:"A few ___ of snow fell, but it never really started to snow properly.",opts:["flakes","drops","blankets","falls"],a:"flakes"}
      ],
      match:{pairs:[
        ["The melting snow has caused","severe flooding in the area."],
        ["Many villages were cut off","by heavy snow."],
        ["Fresh snow fell during the night.","The ground was covered in a thick blanket."],
        ["We had to wade through","deep snow to get there."]
      ]}
    },
    { word:"cloud",
      collocations:{
        "Verb + cloud":["clouds cover the sun","clouds float across the sky","clouds gather"],
        "Adjective + cloud":["white / dark clouds","rain / storm clouds","thick cloud","fluffy clouds"]
      },
      fills:[
        {s:"Dark clouds suddenly ___ the sun and I had to put a jumper on.",opts:["covered","gathered","blocked","hid"],a:"covered"},
        {s:"A few minutes after take-off, our plane ___ through the clouds into bright sunlight.",opts:["broke","flew","passed","climbed"],a:"broke"},
        {s:"It was a beautiful day with just a few, fluffy ___ clouds in the sky.",opts:["white","dark","storm","thick"],a:"white"},
        {s:"Visibility at the airport was poor because of the ___ cloud and heavy rain.",opts:["thick","white","fluffy","light"],a:"thick"}
      ],
      match:{pairs:[
        ["Dark clouds gathered","on the horizon."],
        ["White clouds floated","across the blue sky."],
        ["Storm clouds were building","to the west."],
        ["The clouds covered the sun","and it suddenly got cold."]
      ]}
    },
    { word:"fog",
      collocations:{
        "Common expressions":["fog rolls in","get lost in thick fog","fog lifts / clears","heavy / thick / dense fog","a blanket of fog"]
      },
      fills:[
        {s:"We were hopelessly ___ in thick fog. We stopped at a petrol station to ask where we were.",opts:["lost","stuck","caught","trapped"],a:"lost"},
        {s:"It was lovely and sunny when we arrived at the beach, but then the fog ___ in from the sea.",opts:["rolled","came","crept","moved"],a:"rolled"},
        {s:"The fog finally ___ around midday and it became quite sunny.",opts:["lifted","rolled","cleared","moved"],a:"lifted"},
        {s:"The village was shrouded in a ___ of fog all morning.",opts:["blanket","cloud","cover","sheet"],a:"blanket"}
      ],
      match:{pairs:[
        ["The fog rolled in","from the sea during the night."],
        ["We were delayed","because of thick fog at the airport."],
        ["The fog lifted","by mid-morning."],
        ["We got completely lost","in the dense fog."]
      ]}
    },
    { word:"sun",
      collocations:{
        "Verb + sun":["the sun rises / comes up","the sun sets / goes down","the sun shines","the sun comes out"],
        "Common expressions":["sit in the sun","avoid the midday sun","the sun is in your eyes","shield your eyes from the sun"]
      },
      fills:[
        {s:"Be careful when you're on holiday. ___ the midday sun.",opts:["Avoid","Enjoy","Sit in","Block"],a:"Avoid"},
        {s:"We sat drinking beer by the sea, watching the sun ___ down.",opts:["set","rise","come","go"],a:"set"},
        {s:"The sun finally ___ out from behind the clouds after lunch.",opts:["came","went","rose","set"],a:"came"},
        {s:"I can't read this — the ___ is in my eyes.",opts:["sun","light","glare","reflection"],a:"sun"}
      ],
      match:{pairs:[
        ["The sun rises","in the east and sets in the west."],
        ["We sat in the sun","and ate our picnic."],
        ["Shield your eyes","from the bright sun."],
        ["The sun came out","and it turned into a lovely day."]
      ]}
    }
  ]
},

{
  id:6, title:"The Natural World", emoji:"🌊", color:"#1CB0F6",
  words:[
    { word:"river",
      collocations:{
        "Verb + river":["cross a river","pollute a river","rivers flow","rivers freeze","sail up / down a river"],
        "Adjective + river":["a deep / shallow river","a wide / narrow river","a long river"],
        "Common expressions":["fall into a river","drift down a river","catch fish in a river"]
      },
      fills:[
        {s:"The river ___ over completely during the freezing weather.",opts:["froze","flooded","dried","stopped"],a:"froze"},
        {s:"The only way to ___ the river is by ferry. There isn't a bridge for miles.",opts:["cross","reach","get over","sail"],a:"cross"},
        {s:"Waste from factories continues to ___ our rivers, killing fish and wildlife.",opts:["pollute","damage","harm","destroy"],a:"pollute"},
        {s:"I don't think we'll be able to swim across the river at this point. It's far too ___.",opts:["deep","wide","fast","long"],a:"deep"}
      ],
      match:{pairs:[
        ["We were only able to sail","up the river for a few miles."],
        ["They're building a new bridge","across the river."],
        ["He accidentally fell","into the river."],
        ["The river flows","through the middle of the city."]
      ]}
    },
    { word:"sea",
      collocations:{
        "Adjective + sea":["heavy / rough seas","a calm / flat sea","the open sea"],
        "Common expressions":["swim in the sea","dive into the sea","live by the sea","go by sea","drown at sea"]
      },
      fills:[
        {s:"I prefer to travel by ___. I love being on a ship.",opts:["sea","air","land","train"],a:"sea"},
        {s:"The sea was very ___ and our boat rocked from side to side.",opts:["rough","calm","deep","clear"],a:"rough"},
        {s:"She dived ___ the sea and swam underwater for several metres.",opts:["into","in","through","under"],a:"into"},
        {s:"The fisherman was lost at ___ during the terrible storm.",opts:["sea","water","ocean","river"],a:"sea"}
      ],
      match:{pairs:[
        ["We live by the sea","and I swim every morning."],
        ["The sea was calm","and the crossing was very pleasant."],
        ["We could see the open sea","from our hotel window."],
        ["He swam far out","into the sea."]
      ]}
    },
    { word:"beach",
      collocations:{
        "Common expressions":["go to the beach","lie on the beach","walk along the beach","a sandy / rocky beach","a deserted beach","clean up a beach"]
      },
      fills:[
        {s:"I had the whole beach to myself. It was ___.",opts:["deserted","rocky","sandy","clean"],a:"deserted"},
        {s:"The beach is very dirty. They need to ___ it up.",opts:["clean","tidy","clear","wash"],a:"clean"},
        {s:"Our children love ___ in the sand and making sand castles.",opts:["playing","digging","sitting","lying"],a:"playing"},
        {s:"It was very hot so we decided to spend the day ___ the beach.",opts:["on","at","by","along"],a:"on"}
      ],
      match:{pairs:[
        ["When the tide went out,","we walked across the wet sand."],
        ["I used a towel to brush","the dry sand off my feet."],
        ["My feet kept sinking into","the soft sand."],
        ["The east coast is famous","for its endless sandy beaches."]
      ]}
    },
    { word:"mountain",
      collocations:{
        "Verb + mountain":["climb a mountain","go up a mountain","reach the top of a mountain","be surrounded by mountains"],
        "Common expressions":["the foot / slope / top of a mountain","a mountain range","mountain air"]
      },
      fills:[
        {s:"Athens is ___ by mountains. This makes it very hot in summer.",opts:["surrounded","covered","hidden","blocked"],a:"surrounded"},
        {s:"K2 in the Himalayas is a very difficult mountain to ___.",opts:["climb","reach","conquer","cross"],a:"climb"},
        {s:"We didn't reach the ___ of the mountain. We had to turn back because of bad weather.",opts:["top","foot","slope","side"],a:"top"},
        {s:"My village is situated on the ___ of a steep mountain, about halfway up.",opts:["slope","top","foot","side"],a:"slope"}
      ],
      match:{pairs:[
        ["It was a long climb","up the mountain."],
        ["I enjoy walking","in the mountains at weekends."],
        ["We could see","snow on the mountain tops."],
        ["The view from","the top of the mountain was spectacular."]
      ]}
    }
  ]
},

{
  id:7, title:"Transport", emoji:"🚗", color:"#FF4B4B",
  words:[
    { word:"car",
      collocations:{
        "Verb + car":["drive a car","park a car","hire / rent a car","crash a car","start the car","get into / out of a car"],
        "Common expressions":["a car breaks down","car park","by car","give someone a lift","a second-hand car"]
      },
      fills:[
        {s:"Our ___ broke down on the motorway and we had to call for help.",opts:["car","bus","train","van"],a:"car"},
        {s:"I've decided to hire a ___ for the weekend.",opts:["car","van","bike","taxi"],a:"car"},
        {s:"She ___ the car into the back of a lorry.",opts:["crashed","drove","parked","started"],a:"crashed"},
        {s:"Can you give me a ___ to the station? My car's in the garage.",opts:["lift","ride","drive","take"],a:"lift"}
      ],
      match:{pairs:[
        ["Our car broke down","on the motorway."],
        ["I gave him a lift","to the airport."],
        ["She parked the car","in the car park."],
        ["We decided to go","by car rather than by train."]
      ]}
    },
    { word:"bus",
      collocations:{
        "Verb + bus":["catch a bus","miss a bus","take a bus","wait for a bus","get on / off a bus"],
        "Common expressions":["a bus stop","a bus route","by bus","a bus pass","the bus is full"]
      },
      fills:[
        {s:"I ___ the last bus and had to walk home in the rain.",opts:["missed","caught","took","waited for"],a:"missed"},
        {s:"I usually ___ a bus to work. It's much cheaper than driving.",opts:["take","catch","get","use"],a:"take"},
        {s:"We had to wait ages at the ___ stop. The bus was very late.",opts:["bus","car","taxi","train"],a:"bus"},
        {s:"She got ___ the bus at the wrong stop and had to walk back.",opts:["off","on","out of","away from"],a:"off"}
      ],
      match:{pairs:[
        ["I take the bus","to work every morning."],
        ["She missed the last bus","and had to get a taxi."],
        ["We waited at the bus stop","for half an hour."],
        ["You can go by bus","or by underground."]
      ]}
    },
    { word:"train",
      collocations:{
        "Verb + train":["catch a train","miss a train","take a train","get on / off a train"],
        "Common expressions":["a train station","by train","the train is on time / delayed","a train timetable","a return / single ticket"]
      },
      fills:[
        {s:"We caught the last ___ and arrived home just before midnight.",opts:["train","bus","taxi","flight"],a:"train"},
        {s:"The train was ___ by about thirty minutes because of signal problems.",opts:["delayed","late","stopped","cancelled"],a:"delayed"},
        {s:"I prefer to travel by ___ — it's more comfortable than driving.",opts:["train","car","bus","plane"],a:"train"},
        {s:"Could I have a ___ ticket to Edinburgh, please?",opts:["return","single","cheap","first class"],a:"return"}
      ],
      match:{pairs:[
        ["We nearly missed the train","but we made it just in time."],
        ["The train arrived","exactly on time."],
        ["She prefers to travel","by train rather than by car."],
        ["I got on the wrong train","and had to go back."]
      ]}
    },
    { word:"plane",
      collocations:{
        "Verb + plane":["catch / take a plane","board a plane","the plane takes off / lands","the plane is delayed / cancelled"],
        "Common expressions":["by plane","a plane ticket","a flight","check in","go through security"]
      },
      fills:[
        {s:"Our ___ took off two hours late due to a technical problem.",opts:["plane","train","bus","car"],a:"plane"},
        {s:"I'm scared of ___ so I prefer to travel by train.",opts:["flying","driving","sailing","travelling"],a:"flying"},
        {s:"Passengers were asked to ___ at gate 12.",opts:["board","check in","land","take off"],a:"board"},
        {s:"The plane finally ___ after a three-hour delay.",opts:["landed","took off","arrived","departed"],a:"landed"}
      ],
      match:{pairs:[
        ["The plane took off","two hours late."],
        ["We had to go through security","before boarding the plane."],
        ["The flight was delayed","due to bad weather."],
        ["She booked her plane ticket","three months in advance."]
      ]}
    },
    { word:"taxi",
      collocations:{
        "Verb + taxi":["call / get a taxi","take a taxi","hail a taxi"],
        "Common expressions":["a taxi rank","a taxi driver","by taxi","split the taxi fare"]
      },
      fills:[
        {s:"It's raining heavily. Let's ___ a taxi.",opts:["get","call","hail","take"],a:"get"},
        {s:"She ___ a taxi outside the hotel and gave the driver the address.",opts:["hailed","called","got","took"],a:"hailed"},
        {s:"It's only a short distance. Shall we walk or take a ___?",opts:["taxi","bus","train","car"],a:"taxi"},
        {s:"The taxi ___ arrived late and we nearly missed the train.",opts:["driver","fare","rank","ride"],a:"driver"}
      ],
      match:{pairs:[
        ["We hailed a taxi","outside the restaurant."],
        ["The taxi driver","knew a short cut."],
        ["She called a taxi","to take her to the airport."],
        ["They split the taxi fare","between them."]
      ]}
    }
  ]
},

{
  id:8, title:"Meals & Eating Out", emoji:"🍽️", color:"#FF9600",
  words:[
    { word:"restaurant",
      collocations:{
        "Verb + restaurant":["eat at a restaurant","book a restaurant","go to a restaurant","recommend a restaurant"],
        "Common expressions":["a local restaurant","a fast food restaurant","a restaurant review","the restaurant is full"]
      },
      fills:[
        {s:"I'd like to ___ a table for two at 8 o'clock, please.",opts:["book","get","reserve","make"],a:"book"},
        {s:"Could you ___ a good Italian restaurant near here?",opts:["recommend","suggest","find","know"],a:"recommend"},
        {s:"The ___ was fully booked for the whole weekend.",opts:["restaurant","table","place","bar"],a:"restaurant"},
        {s:"We decided to ___ to a restaurant to celebrate her birthday.",opts:["go","eat","walk","drive"],a:"go"}
      ],
      match:{pairs:[
        ["We booked the restaurant","a week in advance."],
        ["The restaurant was fully","booked for Saturday night."],
        ["She recommended a lovely restaurant","near the city centre."],
        ["We went to a local restaurant","for dinner."]
      ]}
    },
    { word:"menu",
      collocations:{
        "Verb + menu":["look at the menu","study the menu","ask for the menu","order from the menu"],
        "Common expressions":["on the menu","a set menu","a children's menu","the menu changes daily"]
      },
      fills:[
        {s:"Could we see the ___, please? We're ready to order.",opts:["menu","bill","card","list"],a:"menu"},
        {s:"The waiter handed us the ___ and told us about the daily specials.",opts:["menu","bill","card","order"],a:"menu"},
        {s:"Is there a vegetarian option ___ the menu?",opts:["on","in","at","from"],a:"on"},
        {s:"We chose the ___ menu — it was better value.",opts:["set","children's","daily","full"],a:"set"}
      ],
      match:{pairs:[
        ["She studied the menu","carefully before ordering."],
        ["The restaurant offers","a set menu at lunchtime."],
        ["I asked the waiter","to bring me the menu."],
        ["There are several vegetarian options","on the menu."]
      ]}
    },
    { word:"waiter / bill",
      collocations:{
        "Verb + waiter":["call the waiter","signal to the waiter","tip the waiter"],
        "Verb + bill":["ask for the bill","pay the bill","split the bill","the bill comes to"]
      },
      fills:[
        {s:"Excuse me! Could we have the ___, please? We're in a hurry.",opts:["bill","menu","waiter","card"],a:"bill"},
        {s:"We decided to ___ the bill between the four of us.",opts:["split","share","divide","pay"],a:"split"},
        {s:"The ___ came over and asked if everything was all right.",opts:["waiter","manager","chef","barman"],a:"waiter"},
        {s:"The bill ___ to €85 for four people.",opts:["came","added","totalled","got"],a:"came"}
      ],
      match:{pairs:[
        ["She called the waiter over","and complained about the food."],
        ["We decided to split the bill","equally between us."],
        ["Could we have the bill,","please? We need to leave."],
        ["The waiter brought","our food very quickly."]
      ]}
    },
    { word:"breakfast",
      collocations:{
        "Verb + breakfast":["have breakfast","make breakfast","skip breakfast","eat breakfast","serve breakfast"],
        "Common expressions":["a full English breakfast","a continental breakfast","breakfast time","bed and breakfast"]
      },
      fills:[
        {s:"I never have time to eat ___ in the morning — I'm always in a rush.",opts:["breakfast","lunch","dinner","food"],a:"breakfast"},
        {s:"The hotel serves ___ from 7 to 10 every morning.",opts:["breakfast","meals","food","brunch"],a:"breakfast"},
        {s:"She ___ breakfast and went straight to work without eating anything.",opts:["skipped","missed","forgot","lost"],a:"skipped"},
        {s:"We stayed at a lovely ___ and breakfast near the coast.",opts:["bed","bed and breakfast","small hotel","cottage"],a:"bed and breakfast"}
      ],
      match:{pairs:[
        ["I always skip breakfast","when I'm in a hurry."],
        ["The hotel serves","a full English breakfast."],
        ["She made breakfast","for the whole family."],
        ["Breakfast is served","between 7 and 9."]
      ]}
    }
  ]
},

{
  id:9, title:"Drink", emoji:"☕", color:"#CE82FF",
  words:[
    { word:"coffee",
      collocations:{
        "Common expressions":["a cup of coffee","make coffee","instant coffee","ground coffee","a coffee machine","strong / weak coffee","black / white coffee","decaffeinated coffee"]
      },
      fills:[
        {s:"Do you like your coffee ___ or do you prefer it weak?",opts:["strong","black","hot","fresh"],a:"strong"},
        {s:"I prefer ___ coffee — I don't take milk.",opts:["black","white","strong","decaffeinated"],a:"black"},
        {s:"She ___ a pot of coffee and brought it to the table.",opts:["made","brewed","poured","prepared"],a:"made"},
        {s:"He drinks far too much coffee. He should switch to ___ coffee.",opts:["decaffeinated","instant","weak","ground"],a:"decaffeinated"}
      ],
      match:{pairs:[
        ["Do you take milk","in your coffee?"],
        ["She made a pot","of fresh coffee."],
        ["I only drink","decaffeinated coffee at night."],
        ["He had two cups","of strong black coffee."]
      ]}
    },
    { word:"tea",
      collocations:{
        "Common expressions":["a cup of tea","make tea","brew tea","strong / weak tea","herbal tea","put the kettle on"]
      },
      fills:[
        {s:"Do you like your tea strong or do you prefer it ___?",opts:["weak","black","cold","light"],a:"weak"},
        {s:"She ___ the kettle on and made a pot of tea.",opts:["put","boiled","filled","switched"],a:"put"},
        {s:"I prefer ___ tea — I don't like it too strong.",opts:["weak","strong","herbal","black"],a:"weak"},
        {s:"Would you like a cup of ___? I've just put the kettle on.",opts:["tea","coffee","water","juice"],a:"tea"}
      ],
      match:{pairs:[
        ["She put the kettle on","to make some tea."],
        ["He drinks herbal tea","in the evenings."],
        ["Would you like","a cup of tea?"],
        ["I take my tea","with just a little milk."]
      ]}
    },
    { word:"beer / wine",
      collocations:{
        "Verb + beer":["order a beer","have a beer","a glass of beer","draft beer"],
        "Verb + wine":["open a bottle of wine","pour wine","chill wine","a glass of wine","red / white / rosé wine"]
      },
      fills:[
        {s:"She opened a ___ of red wine and poured two glasses.",opts:["bottle","glass","can","jug"],a:"bottle"},
        {s:"Could you ___ the wine in the fridge for about an hour before dinner?",opts:["chill","cool","put","place"],a:"chill"},
        {s:"He ordered a ___ of draft beer and sat by the window.",opts:["glass","pint","bottle","can"],a:"pint"},
        {s:"They shared a ___ of white wine with their meal.",opts:["bottle","glass","carafe","jug"],a:"bottle"}
      ],
      match:{pairs:[
        ["He ordered a pint","of cold beer."],
        ["She poured two glasses","of red wine."],
        ["The wine was chilled","to perfection."],
        ["We shared a bottle of wine","between us."]
      ]}
    }
  ]
},

{
  id:10, title:"Shopping & Food", emoji:"🛒", color:"#FF4B4B",
  words:[
    { word:"shop / store",
      collocations:{
        "Verb + shop":["go shopping","do the shopping","open / close a shop","window shopping"],
        "Common expressions":["a shopping centre","a department store","a corner shop","a chain of shops"]
      },
      fills:[
        {s:"I usually ___ the shopping on Saturday morning.",opts:["do","go","make","finish"],a:"do"},
        {s:"I'm going to ___ shopping this afternoon. Do you need anything?",opts:["go","do","get","make"],a:"go"},
        {s:"They're planning to open a new shopping ___ on the outskirts of town.",opts:["centre","mall","store","area"],a:"centre"},
        {s:"We walked along the high street doing a bit of ___ shopping.",opts:["window","online","food","clothes"],a:"window"}
      ],
      match:{pairs:[
        ["She does her shopping","online these days."],
        ["The shop is closed","on Sundays."],
        ["We went window shopping","but didn't buy anything."],
        ["The department store","has six floors."]
      ]}
    },
    { word:"price",
      collocations:{
        "Verb + price":["pay the price","reduce the price","put up the price","the price rises / falls"],
        "Adjective + price":["a high / low price","a reasonable price","a fair price","half price"]
      },
      fills:[
        {s:"I thought the price was very ___. I expected to pay much more.",opts:["reasonable","high","low","expensive"],a:"reasonable"},
        {s:"The price of petrol has been ___ steadily for the past year.",opts:["rising","falling","dropping","going"],a:"rising"},
        {s:"Everything in the sale was ___.",opts:["half price","reduced","cheaper","discounted"],a:"half price"},
        {s:"I thought the antique was good value — she paid a ___ price for it.",opts:["fair","high","low","reasonable"],a:"fair"}
      ],
      match:{pairs:[
        ["The price of food","has risen sharply this year."],
        ["Everything was reduced","to half price in the sale."],
        ["I think the price is fair","for such a high quality item."],
        ["They put up the price","of coffee by 20%."]
      ]}
    },
    { word:"food",
      collocations:{
        "Common expressions":["fresh / frozen food","junk food","fast food","health food","organic food","cook food","prepare food","serve food"]
      },
      fills:[
        {s:"I try to avoid ___ food — it's full of salt, fat and sugar.",opts:["junk","fresh","health","fast"],a:"junk"},
        {s:"She buys only ___ food — she says it's better for the environment.",opts:["organic","fresh","frozen","healthy"],a:"organic"},
        {s:"The restaurant ___ food until midnight.",opts:["serves","cooks","prepares","makes"],a:"serves"},
        {s:"I prefer to buy ___ food rather than frozen — it tastes so much better.",opts:["fresh","organic","healthy","real"],a:"fresh"}
      ],
      match:{pairs:[
        ["She only eats","organic food."],
        ["Fast food is","convenient but unhealthy."],
        ["The restaurant serves","food all day."],
        ["Fresh food is","better than frozen food."]
      ]}
    },
    { word:"money",
      collocations:{
        "Verb + money":["earn money","save money","spend money","waste money","borrow money","lend money","invest money"],
        "Common expressions":["a lot of money","good value for money","make money","run out of money"]
      },
      fills:[
        {s:"She ___ all her money on clothes and then had nothing left for food.",opts:["spent","used","wasted","gave"],a:"spent"},
        {s:"I'm trying to ___ money to buy a new computer.",opts:["save","earn","make","get"],a:"save"},
        {s:"He ___ money from the bank to start his own business.",opts:["borrowed","lent","took","got"],a:"borrowed"},
        {s:"The holiday was excellent ___ for money.",opts:["value","cost","worth","price"],a:"value"}
      ],
      match:{pairs:[
        ["She saves money","by cooking at home."],
        ["He borrowed money","from his parents."],
        ["We ran out of money","halfway through the holiday."],
        ["It's good value","for money."]
      ]}
    }
  ]
},

{
  id:11, title:"People & Body", emoji:"👤", color:"#CE82FF",
  words:[
    { word:"face",
      collocations:{
        "Common expressions":["wash your face","make a face","pull a face","recognize someone's face","a familiar face","a pretty / handsome face"]
      },
      fills:[
        {s:"Go and ___ your face — you're covered in mud!",opts:["wash","clean","dry","rub"],a:"wash"},
        {s:"The child ___ a face when he was told to eat his vegetables.",opts:["made","pulled","put","gave"],a:"made"},
        {s:"I recognized his ___ but I couldn't remember his name.",opts:["face","name","voice","look"],a:"face"},
        {s:"She looked at me with a puzzled expression on her ___.",opts:["face","eyes","head","look"],a:"face"}
      ],
      match:{pairs:[
        ["She washed her face","and brushed her teeth."],
        ["He pulled a face","when he tasted the medicine."],
        ["I recognized his face","but couldn't remember his name."],
        ["She had a smile on her face","all morning."]
      ]}
    },
    { word:"hair",
      collocations:{
        "Verb + hair":["wash your hair","cut your hair","brush / comb your hair","dry your hair","dye your hair"],
        "Adjective + hair":["long / short hair","straight / curly hair","fair / dark hair","thick / thin hair"]
      },
      fills:[
        {s:"She ___ her hair every morning before going to school.",opts:["brushes","washes","dries","cuts"],a:"brushes"},
        {s:"I need to get my hair ___. It's getting far too long.",opts:["cut","washed","dried","brushed"],a:"cut"},
        {s:"She used to have ___ hair, but she dyed it black.",opts:["fair","dark","long","curly"],a:"fair"},
        {s:"He was completely ___ by the time he was thirty.",opts:["bald","grey","white","thin"],a:"bald"}
      ],
      match:{pairs:[
        ["She washed and dried","her hair before the party."],
        ["He's started to go grey","at the temples."],
        ["She had her hair cut","at an expensive salon."],
        ["He's going bald","but he doesn't seem to mind."]
      ]}
    },
    { word:"hand / arm",
      collocations:{
        "Verb + hand":["shake hands","hold hands","wave your hand","raise your hand","clap your hands"],
        "Common expressions":["give someone a hand","lend a hand","by hand","on the other hand"]
      },
      fills:[
        {s:"Could you give me a ___ with these heavy bags?",opts:["hand","help","lift","pull"],a:"hand"},
        {s:"The two leaders ___ hands and smiled for the cameras.",opts:["shook","held","raised","clapped"],a:"shook"},
        {s:"She ___ her hand to ask the teacher a question.",opts:["raised","waved","shook","held"],a:"raised"},
        {s:"The dress was made ___ hand by a skilled craftsperson.",opts:["by","with","from","using"],a:"by"}
      ],
      match:{pairs:[
        ["They shook hands","and introduced themselves."],
        ["She waved her hand","to attract his attention."],
        ["Could you lend a hand","with the washing up?"],
        ["They held hands","as they walked along the beach."]
      ]}
    }
  ]
},

{
  id:12, title:"Health & Sport", emoji:"⚽", color:"#58CC02",
  words:[
    { word:"doctor",
      collocations:{
        "Verb + doctor":["see a doctor","go to the doctor","visit the doctor","call the doctor","the doctor examines / prescribes"],
        "Common expressions":["make an appointment","a doctor's surgery","a general practitioner (GP)"]
      },
      fills:[
        {s:"I think you should ___ a doctor about that cough.",opts:["see","visit","call","get"],a:"see"},
        {s:"I need to ___ an appointment with my doctor.",opts:["make","book","get","arrange"],a:"make"},
        {s:"She went to the ___ because she wasn't feeling well.",opts:["doctor","hospital","chemist","clinic"],a:"doctor"},
        {s:"The doctor ___ some antibiotics for the infection.",opts:["prescribed","gave","recommended","ordered"],a:"prescribed"}
      ],
      match:{pairs:[
        ["I made an appointment","to see my doctor."],
        ["The doctor prescribed","some tablets."],
        ["She went to the doctor","with a bad cough."],
        ["He called the doctor","in the middle of the night."]
      ]}
    },
    { word:"headache",
      collocations:{
        "Verb + headache":["have a headache","get a headache","take something for a headache","a headache gets worse / better"],
        "Adjective + headache":["a terrible / splitting headache","a mild headache"]
      },
      fills:[
        {s:"I've had a ___ headache all day. I need to take some aspirin.",opts:["splitting","mild","small","little"],a:"splitting"},
        {s:"She took two tablets to try to get rid of her ___.",opts:["headache","cold","cough","pain"],a:"headache"},
        {s:"I always get a ___ when I spend too long looking at a computer screen.",opts:["headache","migraine","pain","ache"],a:"headache"},
        {s:"My headache got ___ as the day went on.",opts:["worse","better","bigger","stronger"],a:"worse"}
      ],
      match:{pairs:[
        ["I have a splitting","headache."],
        ["She took some aspirin","for her headache."],
        ["The noise was giving me","a terrible headache."],
        ["My headache got better","after I'd had a rest."]
      ]}
    },
    { word:"football",
      collocations:{
        "Verb + football":["play football","watch football","support a football team","kick a football"],
        "Common expressions":["a football match","a football pitch","a football player","score a goal","the score","the final result"]
      },
      fills:[
        {s:"He's been playing ___ since he was five years old.",opts:["football","tennis","rugby","sport"],a:"football"},
        {s:"I'm going to ___ the match on TV tonight. Are you interested?",opts:["watch","see","follow","attend"],a:"watch"},
        {s:"She scored the winning ___ in the last minute of the game.",opts:["goal","point","shot","kick"],a:"goal"},
        {s:"Which ___ team do you support?",opts:["football","sport","local","national"],a:"football"}
      ],
      match:{pairs:[
        ["He scored three goals","in the match."],
        ["Which team do you","support?"],
        ["The final result was","two goals to one."],
        ["They played football","in the park after school."]
      ]}
    },
    { word:"medicine",
      collocations:{
        "Verb + medicine":["take medicine","prescribe medicine","give someone medicine"],
        "Types":["a pill / tablet","an injection","a bandage","stitches","an x-ray"]
      },
      fills:[
        {s:"The doctor ___ some medicine for my infection.",opts:["prescribed","gave","recommended","ordered"],a:"prescribed"},
        {s:"Remember to ___ your medicine three times a day after meals.",opts:["take","drink","use","have"],a:"take"},
        {s:"She needed ___ stitches in her leg after the accident.",opts:["three","two","five","several"],a:"three"},
        {s:"The nurse gave him an ___ to relieve the pain.",opts:["injection","x-ray","bandage","pill"],a:"injection"}
      ],
      match:{pairs:[
        ["Take this medicine","three times a day."],
        ["The doctor prescribed","antibiotics."],
        ["She had three stitches","in her hand."],
        ["He had an x-ray","to check for broken bones."]
      ]}
    }
  ]
},

{
  id:13, title:"Work & Study", emoji:"💼", color:"#1CB0F6",
  words:[
    { word:"job",
      collocations:{
        "Verb + job":["apply for a job","get a job","lose a job","do a job","offer someone a job","quit a job"],
        "Adjective + job":["a full-time / part-time job","a permanent / temporary job","a well-paid job"]
      },
      fills:[
        {s:"She ___ her job after an argument with her boss.",opts:["quit","lost","left","gave up"],a:"quit"},
        {s:"He's been ___ for a new job for months.",opts:["looking","applying","searching","trying"],a:"looking"},
        {s:"I've been offered a ___ in Paris. Should I take it?",opts:["job","work","position","place"],a:"job"},
        {s:"She has a ___ job at the local supermarket at weekends.",opts:["part-time","full-time","permanent","temporary"],a:"part-time"}
      ],
      match:{pairs:[
        ["She applied for a job","at the local school."],
        ["He lost his job","when the factory closed."],
        ["They offered her","a well-paid job."],
        ["She has a part-time job","at the weekend."]
      ]}
    },
    { word:"school",
      collocations:{
        "Verb + school":["go to school","start school","leave school","attend school","miss school"],
        "Common expressions":["play truant from school","after school","a school holiday","a school uniform"]
      },
      fills:[
        {s:"If you stay away from school, you play ___ from school.",opts:["truant","hooky","away","absent"],a:"truant"},
        {s:"She ___ school at 16 and got a job in a shop.",opts:["left","finished","stopped","quit"],a:"left"},
        {s:"We had to wear a ___ at school — a white shirt and dark trousers.",opts:["uniform","suit","outfit","costume"],a:"uniform"},
        {s:"He's been ___ school a lot lately. I wonder if he's ill.",opts:["missing","skipping","avoiding","leaving"],a:"missing"}
      ],
      match:{pairs:[
        ["She left school","at the age of eighteen."],
        ["He plays truant","from school regularly."],
        ["The children are off school","for the summer."],
        ["She won a prize","at school."]
      ]}
    },
    { word:"book",
      collocations:{
        "Verb + book":["read a book","write a book","publish a book","borrow a book","lend a book","return a book"],
        "Common expressions":["a reference book","a textbook","a paperback / hardback","a bestseller"]
      },
      fills:[
        {s:"I'd like to ___ a book from the library.",opts:["borrow","lend","take","get"],a:"borrow"},
        {s:"If you want to know someone's telephone number, you can look it up in the telephone ___.",opts:["directory","book","list","guide"],a:"directory"},
        {s:"Do you have a ___ of yesterday's newspaper?",opts:["copy","issue","edition","piece"],a:"copy"},
        {s:"She ___ her first novel at the age of twenty-five.",opts:["published","wrote","finished","released"],a:"published"}
      ],
      match:{pairs:[
        ["She borrowed a book","from the library."],
        ["He's writing a book","about his travels."],
        ["The book was published","last year."],
        ["I lent her my book","and she never returned it."]
      ]}
    }
  ]
},

{
  id:14, title:"Personal Items", emoji:"👜", color:"#FF9600",
  words:[
    { word:"bag",
      collocations:{
        "Verb + bag":["pack a bag","carry a bag","leave a bag somewhere","lose a bag","a bag is heavy"],
        "Types":["a handbag","a backpack / rucksack","a carrier bag","a suitcase"]
      },
      fills:[
        {s:"She ___ her bag and caught the first train to London.",opts:["packed","carried","took","lifted"],a:"packed"},
        {s:"I left my ___ on the bus and had to call the lost property office.",opts:["bag","coat","phone","ticket"],a:"bag"},
        {s:"He was carrying a heavy ___ on his back.",opts:["backpack","handbag","suitcase","bag"],a:"backpack"},
        {s:"Could you carry my ___ for me? It's very heavy.",opts:["bag","suitcase","backpack","shopping"],a:"bag"}
      ],
      match:{pairs:[
        ["She packed her bag","the night before."],
        ["He left his bag","on the train."],
        ["I always carry a bag","when I go shopping."],
        ["She lost her handbag","at the station."]
      ]}
    },
    { word:"key",
      collocations:{
        "Verb + key":["use a key","lose a key","find a key","have a spare key","lock / unlock something with a key"],
        "Common expressions":["a bunch of keys","a key ring","a spare key","a master key"]
      },
      fills:[
        {s:"I can't find my ___. I think I've left them at the office.",opts:["keys","bag","phone","wallet"],a:"keys"},
        {s:"Could you give me a ___ key to the flat in case of emergency?",opts:["spare","extra","second","copy"],a:"spare"},
        {s:"She keeps her keys on a ___ that her daughter made.",opts:["key ring","key chain","bunch","hook"],a:"key ring"},
        {s:"If you give someone flowers, we say you give them a ___ of flowers.",opts:["bunch","set","group","collection"],a:"bunch"}
      ],
      match:{pairs:[
        ["I've lost my keys","again."],
        ["She keeps a spare key","under the doormat."],
        ["He unlocked the door","with the spare key."],
        ["I carry all my keys","on a key ring."]
      ]}
    },
    { word:"glasses",
      collocations:{
        "Verb + glasses":["wear glasses","put on your glasses","take off your glasses","need glasses"],
        "Common expressions":["a pair of glasses","reading glasses","prescription glasses","contact lenses","sunglasses"]
      },
      fills:[
        {s:"She ___ her glasses on and studied the small print carefully.",opts:["put","wore","had","carried"],a:"put"},
        {s:"He forgot to bring his ___ and couldn't read the menu.",opts:["glasses","lenses","contacts","sunglasses"],a:"glasses"},
        {s:"I need ___ glasses for reading, but I can see fine at a distance.",opts:["reading","prescription","contact","sun"],a:"reading"},
        {s:"She wears ___ lenses instead of glasses.",opts:["contact","prescription","reading","corrective"],a:"contact"}
      ],
      match:{pairs:[
        ["She can't read without","her glasses."],
        ["He put on his reading glasses","to look at the map."],
        ["She prefers contact lenses","to glasses."],
        ["He took off his glasses","and rubbed his eyes."]
      ]}
    }
  ]
},

{
  id:15, title:"Leisure & Entertainment", emoji:"🎬", color:"#CE82FF",
  words:[
    { word:"film / movie",
      collocations:{
        "Verb + film":["watch a film","see a film","make a film","direct a film","a film is released / showing"],
        "Types of film":["a horror film","a comedy","a thriller","a documentary","an action film"]
      },
      fills:[
        {s:"Have you ___ the new James Bond film yet?",opts:["seen","watched","looked at","viewed"],a:"seen"},
        {s:"The film was ___ by Steven Spielberg.",opts:["directed","made","produced","filmed"],a:"directed"},
        {s:"What kind of ___ do you like? I prefer comedies.",opts:["films","programmes","shows","series"],a:"films"},
        {s:"The new Marvel film is ___ at the local cinema from Friday.",opts:["showing","playing","screening","on"],a:"showing"}
      ],
      match:{pairs:[
        ["The film was directed","by a young Italian director."],
        ["Have you seen","the latest Bond film?"],
        ["The film is showing","at the Odeon this week."],
        ["She prefers comedies","to horror films."]
      ]}
    },
    { word:"music",
      collocations:{
        "Verb + music":["listen to music","play music","make music","turn the music up / down"],
        "Types":["classical / pop / jazz music","live music","background music"]
      },
      fills:[
        {s:"Could you turn the music ___? It's too loud.",opts:["down","up","off","low"],a:"down"},
        {s:"She started ___ to music when she was just three years old.",opts:["listening","playing","making","singing"],a:"listening"},
        {s:"The restaurant played ___ music in the background.",opts:["soft","loud","live","classical"],a:"soft"},
        {s:"He ___ guitar in a band at weekends.",opts:["plays","makes","performs","does"],a:"plays"}
      ],
      match:{pairs:[
        ["She listens to music","while she's doing the housework."],
        ["He plays music","in a band at weekends."],
        ["Turn the music down!","I'm trying to sleep."],
        ["The café has live music","on Friday evenings."]
      ]}
    },
    { word:"holiday",
      collocations:{
        "Verb + holiday":["go on holiday","have a holiday","book a holiday","ruin a holiday","spend a holiday"],
        "Common expressions":["a package holiday","a camping holiday","a working holiday","on holiday","a holiday destination"]
      },
      fills:[
        {s:"We're going ___ holiday to Greece next month.",opts:["on","for","to","at"],a:"on"},
        {s:"We ___ our holiday online — it was much cheaper.",opts:["booked","bought","arranged","planned"],a:"booked"},
        {s:"The bad weather completely ___ our holiday.",opts:["ruined","spoiled","cancelled","destroyed"],a:"ruined"},
        {s:"We went on a ___ holiday — everything was included in the price.",opts:["package","camping","working","luxury"],a:"package"}
      ],
      match:{pairs:[
        ["We went on holiday","to Spain for two weeks."],
        ["She booked the holiday","six months in advance."],
        ["The rain ruined","our camping holiday."],
        ["He spent his holiday","reading and relaxing."]
      ]}
    }
  ]
},

{
  id:16, title:"Travel", emoji:"✈️", color:"#1CB0F6",
  words:[
    { word:"hotel",
      collocations:{
        "Verb + hotel":["book a hotel","check into a hotel","check out of a hotel","stay at a hotel"],
        "Common expressions":["a five-star hotel","a budget hotel","hotel reception","room service"]
      },
      fills:[
        {s:"I've ___ a single room at the Holiday Inn for two nights.",opts:["booked","reserved","stayed","checked"],a:"booked"},
        {s:"We ___ into the hotel and went straight to our room.",opts:["checked","booked","walked","arrived"],a:"checked"},
        {s:"She stayed at a ___ hotel in the city centre.",opts:["five-star","budget","small","local"],a:"five-star"},
        {s:"We ordered ___ service as we were too tired to go down to the restaurant.",opts:["room","hotel","dinner","food"],a:"room"}
      ],
      match:{pairs:[
        ["We checked into the hotel","at midnight."],
        ["She booked a five-star hotel","for their anniversary."],
        ["They checked out of the hotel","early in the morning."],
        ["We ordered room service","and ate in our room."]
      ]}
    },
    { word:"passport",
      collocations:{
        "Verb + passport":["apply for a passport","renew a passport","check passports","lose a passport","show your passport"]
      },
      fills:[
        {s:"My ___ expires next month, so I need to renew it.",opts:["passport","visa","ticket","card"],a:"passport"},
        {s:"She ___ her passport at the border and was waved through.",opts:["showed","checked","produced","presented"],a:"showed"},
        {s:"I need to ___ my passport — it expired last year.",opts:["renew","update","replace","get"],a:"renew"},
        {s:"He lost his ___ and had to go to the embassy for help.",opts:["passport","ticket","luggage","wallet"],a:"passport"}
      ],
      match:{pairs:[
        ["Could you show me","your passport, please?"],
        ["She had to renew her passport","before the trip."],
        ["He lost his passport","on holiday."],
        ["You need a valid passport","to enter the country."]
      ]}
    },
    { word:"luggage",
      collocations:{
        "Verb + luggage":["pack your luggage","carry your luggage","check in your luggage","lose your luggage"],
        "Common expressions":["hand luggage","excess luggage","a piece of luggage","luggage allowance"]
      },
      fills:[
        {s:"I packed my ___ the night before the flight.",opts:["luggage","bags","suitcase","things"],a:"luggage"},
        {s:"My ___ was lost by the airline and I had to buy new clothes.",opts:["luggage","bags","suitcase","belongings"],a:"luggage"},
        {s:"You're only allowed one piece of ___ luggage on the flight.",opts:["hand","cabin","small","carry-on"],a:"hand"},
        {s:"She had to pay for ___ luggage — her suitcase was over the limit.",opts:["excess","extra","too much","heavy"],a:"excess"}
      ],
      match:{pairs:[
        ["I packed my luggage","the night before."],
        ["The airline lost","my luggage."],
        ["You're only allowed","one piece of hand luggage."],
        ["She had to pay","for excess luggage."]
      ]}
    }
  ]
},

{
  id:17, title:"Reading & Writing", emoji:"📖", color:"#58CC02",
  words:[
    { word:"newspaper",
      collocations:{
        "Verb + newspaper":["read a newspaper","buy a newspaper","look at a newspaper","a newspaper is published"],
        "Common expressions":["a daily newspaper","a local newspaper","a national newspaper","a newspaper report","a copy of a newspaper"]
      },
      fills:[
        {s:"Do you have a ___ of yesterday's newspaper?",opts:["copy","issue","edition","piece"],a:"copy"},
        {s:"She ___ her local newspaper every morning over breakfast.",opts:["reads","buys","looks at","gets"],a:"reads"},
        {s:"The story was reported in all the ___ newspapers.",opts:["national","local","daily","popular"],a:"national"},
        {s:"The ___ reported that the company was going bankrupt.",opts:["newspaper","report","story","article"],a:"newspaper"}
      ],
      match:{pairs:[
        ["She reads the newspaper","every morning."],
        ["Could I borrow","your newspaper?"],
        ["The story was on the front page","of the newspaper."],
        ["He bought a newspaper","at the station."]
      ]}
    },
    { word:"letter",
      collocations:{
        "Verb + letter":["write a letter","send a letter","receive a letter","post a letter","open a letter"],
        "Common expressions":["a formal / informal letter","a letter of complaint","a covering letter","a letter of application"]
      },
      fills:[
        {s:"She ___ a letter to the company complaining about the service.",opts:["wrote","sent","posted","typed"],a:"wrote"},
        {s:"I ___ an interesting letter from my old teacher this morning.",opts:["received","got","had","found"],a:"received"},
        {s:"Don't forget to ___ the letter before you go out.",opts:["post","send","write","seal"],a:"post"},
        {s:"He had to write a ___ letter when applying for the job.",opts:["covering","formal","complaint","application"],a:"covering"}
      ],
      match:{pairs:[
        ["She wrote a letter","of complaint to the manager."],
        ["I received a letter","from the bank."],
        ["Could you post this letter","on your way to work?"],
        ["He forgot to sign","the letter."]
      ]}
    }
  ]
},

{
  id:18, title:"Technology & Time", emoji:"💻", color:"#FF4B4B",
  words:[
    { word:"computer",
      collocations:{
        "Verb + computer":["use a computer","switch on / off a computer","a computer crashes","save work on a computer"],
        "Common expressions":["a computer screen","a laptop","a computer program","computer skills"]
      },
      fills:[
        {s:"My ___ crashed and I lost all my work.",opts:["computer","laptop","phone","tablet"],a:"computer"},
        {s:"Could you ___ on the computer and check my email?",opts:["switch","turn","put","start"],a:"switch"},
        {s:"She has excellent ___ skills — she can do anything on a computer.",opts:["computer","IT","technical","digital"],a:"computer"},
        {s:"Don't forget to ___ your work before you turn off the computer.",opts:["save","keep","store","back up"],a:"save"}
      ],
      match:{pairs:[
        ["My computer crashed","and I lost all my work."],
        ["She works on a laptop","from home."],
        ["Switch off the computer","when you've finished."],
        ["He has good computer skills","and can use most programs."]
      ]}
    },
    { word:"phone",
      collocations:{
        "Verb + phone":["call someone on the phone","answer the phone","hang up the phone","pick up the phone"],
        "Common expressions":["by phone","a mobile phone","a phone number","a phone call","a text message"]
      },
      fills:[
        {s:"She ___ the phone and called for help.",opts:["picked up","answered","hung up","dropped"],a:"picked up"},
        {s:"If you don't know someone's phone number, you can look it up in the telephone ___.",opts:["directory","book","list","guide"],a:"directory"},
        {s:"He ___ up the phone without saying goodbye.",opts:["hung","put","set","laid"],a:"hung"},
        {s:"Could you give me a ___? I need to speak to you urgently.",opts:["call","phone","ring","buzz"],a:"call"}
      ],
      match:{pairs:[
        ["She picked up the phone","and called the doctor."],
        ["He hung up the phone","without saying goodbye."],
        ["Could you give me a ring","this evening?"],
        ["I left my phone","on the bus."]
      ]}
    },
    { word:"time",
      collocations:{
        "Verb + time":["spend time","waste time","save time","have time","run out of time","take time"],
        "Common expressions":["on time","in time","at the same time","from time to time","in no time","a long time"]
      },
      fills:[
        {s:"The train arrived exactly ___ time — not a minute late.",opts:["on","in","at","by"],a:"on"},
        {s:"We managed to get there just ___ time to catch the last train.",opts:["in","on","at","by"],a:"in"},
        {s:"I love cooking, but it ___ a lot of time.",opts:["takes","needs","requires","uses"],a:"takes"},
        {s:"She ___ a lot of time reading when she was young.",opts:["spent","used","wasted","passed"],a:"spent"}
      ],
      match:{pairs:[
        ["The train arrived","on time."],
        ["We arrived just in time","to catch the last bus."],
        ["Don't waste time","doing unnecessary things."],
        ["She spends a lot of time","reading."]
      ]}
    }
  ]
},

{
  id:19, title:"People & Society", emoji:"👥", color:"#CE82FF",
  words:[
    { word:"family",
      collocations:{
        "Common expressions":["a close / large family","bring up a family","start a family","support a family","a single-parent family","foster parents"]
      },
      fills:[
        {s:"They decided to ___ a family as soon as possible.",opts:["start","have","make","build"],a:"start"},
        {s:"She comes from a very ___ family — they see each other every week.",opts:["close","large","happy","big"],a:"close"},
        {s:"He had to work very hard to ___ his family.",opts:["support","feed","help","raise"],a:"support"},
        {s:"She was brought up by ___ parents after her parents died.",opts:["foster","step","adoptive","single"],a:"foster"}
      ],
      match:{pairs:[
        ["She comes from a close","family."],
        ["They started a family","soon after they got married."],
        ["He works hard to support","his family."],
        ["She was raised by","foster parents."]
      ]}
    },
    { word:"friend",
      collocations:{
        "Verb + friend":["make friends","keep in touch with friends","lose touch with friends","have lots of friends"],
        "Adjective + friend":["a close / best friend","an old friend","a good friend"]
      },
      fills:[
        {s:"It's easy to ___ friends when you're young.",opts:["make","have","keep","find"],a:"make"},
        {s:"I've lost ___ with most of my school friends.",opts:["touch","contact","track","sight"],a:"touch"},
        {s:"She's my ___ friend — I've known her for twenty years.",opts:["best","close","old","good"],a:"best"},
        {s:"We try to keep ___ with our friends from university.",opts:["in touch","contact","track","sight"],a:"in touch"}
      ],
      match:{pairs:[
        ["She made lots of friends","at university."],
        ["I've lost touch with","most of my old friends."],
        ["He's my best friend.","We've known each other for years."],
        ["She kept in touch","with her school friends."]
      ]}
    }
  ]
},

{
  id:20, title:"Crime & Law", emoji:"⚖️", color:"#FF4B4B",
  words:[
    { word:"crime",
      collocations:{
        "Verb + crime":["commit a crime","report a crime","solve a crime","prevent crime","crime increases / decreases"],
        "Types of crime":["robbery","theft","murder","fraud","vandalism","drug dealing"]
      },
      fills:[
        {s:"He ___ several crimes before he was finally caught.",opts:["committed","did","made","performed"],a:"committed"},
        {s:"Victims are encouraged to ___ the crime to the police immediately.",opts:["report","tell","inform","notify"],a:"report"},
        {s:"The police are working hard to ___ crime in the city centre.",opts:["reduce","stop","prevent","fight"],a:"reduce"},
        {s:"He was ___ of murder and sentenced to life in prison.",opts:["convicted","accused","charged","found"],a:"convicted"}
      ],
      match:{pairs:[
        ["He committed a serious","crime."],
        ["She reported the crime","to the police immediately."],
        ["The police are trying","to prevent crime."],
        ["He was convicted of","theft."]
      ]}
    },
    { word:"police",
      collocations:{
        "Verb + police":["call the police","contact the police","the police arrest someone","the police investigate"],
        "Common expressions":["a police officer / policeman","a police car","a police station","a police investigation"]
      },
      fills:[
        {s:"She ___ the police as soon as she discovered the break-in.",opts:["called","contacted","phoned","told"],a:"called"},
        {s:"The police ___ three men in connection with the robbery.",opts:["arrested","caught","found","stopped"],a:"arrested"},
        {s:"He had to go to the police ___ to make a statement.",opts:["station","office","car","force"],a:"station"},
        {s:"The police are ___ the disappearance of a local businessman.",opts:["investigating","looking into","examining","studying"],a:"investigating"}
      ],
      match:{pairs:[
        ["She called the police","when she heard the noise."],
        ["The police arrested","two men."],
        ["He went to the police station","to report the theft."],
        ["The police are investigating","the crime."]
      ]}
    }
  ]
},

{
  id:21, title:"Environment", emoji:"🌍", color:"#58CC02",
  words:[
    { word:"environment",
      collocations:{
        "Verb + environment":["protect the environment","damage the environment","pollute the environment","harm the environment"],
        "Common expressions":["the natural environment","an environmental disaster","environmental damage"]
      },
      fills:[
        {s:"We all have a responsibility to ___ the environment.",opts:["protect","save","keep","guard"],a:"protect"},
        {s:"Car fumes ___ the environment and contribute to global warming.",opts:["damage","harm","pollute","destroy"],a:"damage"},
        {s:"The oil spill caused ___ damage to the local environment.",opts:["environmental","serious","natural","major"],a:"environmental"},
        {s:"They are trying to clean up the ___ environment after the factory closed.",opts:["natural","local","surrounding","nearby"],a:"natural"}
      ],
      match:{pairs:[
        ["We must protect","the environment."],
        ["Car fumes damage","the environment."],
        ["The oil spill caused","environmental damage."],
        ["We should all do our bit","to help the environment."]
      ]}
    },
    { word:"rubbish / waste",
      collocations:{
        "Verb + rubbish":["throw away rubbish","put out the rubbish","collect rubbish","dump rubbish"],
        "Common expressions":["household waste","recycling","a rubbish bin","a rubbish dump","recycle waste"]
      },
      fills:[
        {s:"People are using the waste ground to ___ old cars and furniture.",opts:["dump","throw","leave","put"],a:"dump"},
        {s:"Could you put the ___ out tonight? The bin men come tomorrow.",opts:["rubbish","bins","waste","bags"],a:"rubbish"},
        {s:"We try to ___ as much of our household waste as possible.",opts:["recycle","reduce","reuse","collect"],a:"recycle"},
        {s:"The ___ was collected every Tuesday by the council.",opts:["rubbish","waste","bins","recycling"],a:"rubbish"}
      ],
      match:{pairs:[
        ["She put the rubbish","in the bin."],
        ["He dumped his rubbish","in the street."],
        ["We recycle all our","household waste."],
        ["The rubbish is collected","every week."]
      ]}
    }
  ]
},

{
  id:22, title:"Mind & Memory", emoji:"🧠", color:"#CE82FF",
  words:[
    { word:"memory",
      collocations:{
        "Verb + memory":["have a good / bad memory","lose your memory","refresh your memory","jog someone's memory"],
        "Common expressions":["in memory of someone","a distant memory","a childhood memory","fond memories"]
      },
      fills:[
        {s:"She has an excellent ___. She can remember conversations from years ago.",opts:["memory","mind","brain","recall"],a:"memory"},
        {s:"I have fond ___ of my childhood holidays.",opts:["memories","thoughts","feelings","recollections"],a:"memories"},
        {s:"Let me show you the photos to ___ your memory.",opts:["refresh","jog","trigger","help"],a:"refresh"},
        {s:"A new statue was built ___ memory of those who died in the war.",opts:["in","as a","to the","for the"],a:"in"}
      ],
      match:{pairs:[
        ["She has a very good","memory for faces."],
        ["He's losing his memory","as he gets older."],
        ["I have fond memories","of my school days."],
        ["The monument was built","in memory of the victims."]
      ]}
    },
    { word:"idea",
      collocations:{
        "Verb + idea":["have an idea","get an idea","share an idea","reject an idea","accept an idea"],
        "Adjective + idea":["a good / bad idea","a brilliant idea","a crazy idea","the general idea"]
      },
      fills:[
        {s:"I've just had a brilliant ___! Why don't we go camping this weekend?",opts:["idea","thought","plan","suggestion"],a:"idea"},
        {s:"That's a ___ idea — we should definitely do it.",opts:["great","terrible","crazy","bad"],a:"great"},
        {s:"He ___ the idea of building a new motorway through the village.",opts:["rejected","accepted","had","got"],a:"rejected"},
        {s:"Do you have any ___ where I put my keys?",opts:["idea","thought","clue","knowledge"],a:"idea"}
      ],
      match:{pairs:[
        ["She had a brilliant idea","for the project."],
        ["That's a terrible idea.","I don't agree at all."],
        ["He rejected the idea","immediately."],
        ["Do you have any idea","where he went?"]
      ]}
    }
  ]
}
];
