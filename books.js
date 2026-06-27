/* ============================================================
   THE READING ROOM — book library
   ------------------------------------------------------------
   To add your OWN writing: copy a block below, change the
   fields, and paste your text into `body`.

   FIELDS
   - title, author : shown on the cover.
   - color, text   : cloth colour + lettering colour for a
                     generated cover (used when no `cover` image).
   - cover         : OPTIONAL image filename for the front cover,
                     e.g. cover: "my_cover.jpg". Put the file in
                     this same folder. If set, color/text are
                     ignored and the image becomes the whole cover.

   WRITING THE BODY
   - Separate paragraphs with a BLANK LINE.
   - Start a line with "# " to make a centered chapter title.

   ADDING A PHOTO INSIDE A BOOK
   - On its own line (blank line above and below) write:
        ![caption goes here](photo.jpg)
     The caption is optional: ![](photo.jpg) also works.
     Put the image file in this same folder.
   ============================================================ */

var BOOKS = [
  {
    title: "The Lamplighter's Daughter",
    author: "E. M. Hollis",
    color: "#6b2f2a", text: "#f0e0c0",
    body:
`# Chapter One

The lamps along Carrow Street had not been lit in nine years, and yet every evening, at the hour when the bells of St. Anwen fell silent, a single flame appeared at the far end of the row and began, slowly, to walk.

Mara watched it from the attic window. She had counted the nights — forty-one of them now — and on each she had told herself the same gentle lie: that tomorrow she would go down and follow it, and tomorrow she would learn its name.

Her father had been the last lamplighter. He had carried the long brass pole and the little tin of oil, and he had known every lamp by the sound its glass made when the wind passed through it. "A lamp remembers who lit it," he used to say, tapping the side of his nose as though this were a secret the whole street had agreed to keep.

When he did not come home, the lamps went dark, and the city, which had never much liked the light, was glad of it.

But the flame at the end of Carrow Street did not care what the city liked. It came again that night, smaller than before, trembling against the fog, and Mara pressed her hand flat to the cold window and made herself a promise she intended, this time, to keep.

She found her coat. She found the stairs. And for the first time in nine years, she opened the door to the dark and stepped out to meet whatever it was that still believed the street was worth the lighting.

The cobbles were wet. The flame waited, as if it had always known she would come, and when she drew close enough to see by its glow, she understood at once that she had been wrong about everything — the lamps had not forgotten her father at all.`
  },
  {
    title: "Salt and the Long Tide",
    author: "Cordelia Vance",
    color: "#274b52", text: "#e6efe8",
    cover: "cover_tide.jpg",
    body:
`# The Island

There were three ways to leave the island and the sea owned all of them.

Old Niall had tried the first, with a boat and a prayer, and the tide had brought his boots back empty. He had tried the second, with money and a promise, and the only ship that ever called had wanted neither. The third way nobody spoke of, because the third way was simply to stop wanting to leave, and on Bere Sound that was the same as dying.

I was eleven the summer the stranger came. He arrived the way nothing ever arrived — out of the fog, walking, his coat dry though the rain had not stopped in a fortnight. He asked my mother for bread and she gave it, because that is what you do on an island, where every guest might be the sea wearing a face.

He stayed nine days. On the first he mended the net no one could mend. On the third he sang a song my grandmother knew but had never taught a soul. And on the ninth, when the tide went out further than any of us had seen it go, he walked down across the wet and shining flats toward the place where the water should have been, and he did not stop.

My mother held my shoulder so I would not follow.

"Watch," she said. "And remember it true. One day you'll be the only one who saw."

The fog took him at the waterline. The tide came back that evening as it always did, patient and grey and enormous, and it brought, laid neatly above the weed, a single dry boot — Niall's, I swear it, returned after thirty years, with something folded small and white tucked inside.`
  },
  {
    title: "A Field Guide to Vanishing",
    author: "Theo Ashgrove",
    color: "#5a5230", text: "#f3eecf",
    body:
`# On the Art of Disappearing

It is easier to vanish than people suppose. The difficulty is not the leaving; it is the staying gone.

Most who disappear are found within the week, undone by the one habit they could not surrender — a particular coffee, a phone call to a mother, the inability to walk past a bookshop without going in. The body can be hidden. The soul keeps catalogues.

I have made a study of those who managed it. The clockmaker of Reims, who became a different clockmaker in a different town and was undone only by the way he wound a spring. The actress who stepped off a train at a station she had not chosen and lived forty quiet years as a teacher of arithmetic. They share one trait, these successful ghosts: they did not run toward an idea of freedom. They ran toward an ordinary Tuesday and they were content to have it forever.

I write this from a town I will not name. The bread here is poor and the river is brown and I have, at last, no one waiting for me to be anyone in particular. I tell you all of this not to be admired but to be of use, for you are reading because you, too, have wondered how it might be done.

Here, then, is the first and only rule. Decide what you cannot live without, and then live without it for one month before you go. If you survive the month, you will survive the leaving. If you do not — and most do not — be grateful. You have learned in thirty cheap days what would otherwise have cost you a life.`
  },
  {
    title: "The Clockwork Orchard",
    author: "Ilse Brandt",
    color: "#3f3a5c", text: "#e8e2f2",
    body:
`# Spring, Mechanical

In my grandfather's orchard the apples kept perfect time.

He had built them, of course — every tree of brass and patience, every leaf a thin beaten coin that turned to catch a sun that was itself a lantern on a track. He had built the orchard because the real one died in the year of the cold, and he could not bear a garden that refused to keep its promises.

The mechanical trees never failed. They blossomed at six each spring morning with a sound like a hundred small clocks striking at once, and they dropped their fruit at the appointed hour into baskets that wheeled themselves to the kitchen door. Visitors came from three counties to hear the blossoming. My grandfather charged them nothing. He only watched their faces, and in their wonder he found, I think, a kind of forgiveness.

![The oldest tree at first light, its brass leaves still folded.](fig_orchard.png)

I was the one who found the flaw. I was small and I climbed where I should not, and high in the oldest tree I found a single branch he had never finished — bare wire, unbloomed, waiting. I asked him why.

"Because a thing with no fault," he said, "cannot be loved, only admired. I left it so the orchard would have one place to grow." He pressed my hand to the cold wire. "That one is yours. Finish it when you are ready, and not a season before."

He died before the next spring. The orchard blossomed without him, perfectly, terribly on time. And high in the oldest tree the bare branch waited, as it waits still, for a readiness I have spent my whole life failing to feel.`
  },
  {
    title: "Letters to the Drowned City",
    author: "Marguerite Saa",
    color: "#2f5039", text: "#e6f0df",
    body:
`# First Letter

You will not read this, and that is the only reason I can write it.

They say the city went under in a single night, but that is the kind of thing the living tell each other to make the loss a story instead of a wound. It went slowly. It went the way everything goes — a street at a time, a winter at a time, a family deciding over supper that next year, surely, they would move to higher ground, and then not moving, because the windows still held and the bread still rose and the water, for now, stayed politely below the doorstep.

I stayed too. You know I stayed. You begged me from the deck of the last boat and I waved you off with both hands as though I were shooing a child from a hot stove, and the look on your face is the one possession the flood has not yet taken from me.

Now I write to you from the upper floor of a house that used to have a downstairs. The water is a grey mirror across what was the square. At night the drowned lamps still glow, somehow, beneath the surface, and the whole sunken city shines up at me like a sky I am standing on.

It is beautiful. I want you to know that, wherever you are and whatever you have decided to believe about me. It is unbearably beautiful, and I would not have seen it from the deck of any boat.

Tomorrow I will fold this into a bottle and give it to the mirror, and the mirror will carry it nowhere, faithfully, forever. That is the kind of letter this is. That is the only kind I have left to send.`
  },
  {
    title: "The Cartographer of Small Hours",
    author: "Yusuf Adeyemi",
    color: "#6a3a1d", text: "#f2e3cd",
    body:
`# The Hour That Has No Number

There is an hour between three and four in the morning that does not appear on any clock honest enough to admit it.

I have mapped it. This was my work for thirty years — not roads, not coastlines, but the territory of the sleepless, the geography of the hour when the body lies still and the mind goes walking. I drew its rivers, which are regrets, and its mountains, which are the things we meant to say. I marked its one safe harbour, which is the breathing of someone you love asleep beside you, and I noted, in red, the many places where a traveller may be lost.

The maps cannot be sold. No one buys a chart of a country they visit only against their will. But the sleepless find me anyway. They knock at odd hours, which are the only hours they have, and I sit them down and I show them the map and I say: see, you are not the first to come this way. Here is where you are. Here is the road out. It is longer than you would like and it passes through the valley of four o'clock, but it ends, I promise you, at a window going grey with morning.

Most do not believe me. That is all right. The map is not for believing. It is for holding, the way a child holds a stone in the dark — not because the stone will save him, but because it is solid, and his, and proof that the world has edges a hand can find.

Take it. Yes, you, who are reading this at an hour you will not admit to in daylight. The map is yours now. I drew it for exactly this.`
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    color: "#4a2e52", text: "#efe2d2",
    body:
`# Chapter I

It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.

However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.

"My dear Mr. Bennet," said his lady to him one day, "have you heard that Netherfield Park is let at last?"

Mr. Bennet replied that he had not.

"But it is," returned she; "for Mrs. Long has just been here, and she told me all about it."

Mr. Bennet made no answer.

"Do not you want to know who has taken it?" cried his wife impatiently.

"You want to tell me, and I have no objection to hearing it."

This was invitation enough.

"Why, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it that he agreed with Mr. Morris immediately; that he is to take possession before Michaelmas, and some of his servants are to be in the house by the end of next week."

"What is his name?"

"Bingley."

"Is he married or single?"

"Oh! single, my dear, to be sure! A single man of large fortune; four or five thousand a year. What a fine thing for our girls!"

"How so? how can it affect them?"

"My dear Mr. Bennet," replied his wife, "how can you be so tiresome! You must know that I am thinking of his marrying one of them."`
  },
  {
    title: "The Quiet at Wolf's Head",
    author: "R. D. Carrow",
    color: "#3a4a4f", text: "#e4ebec",
    body:
`# The Pass

Snow came early to Wolf's Head that year, and with it came the silence that the old miners feared more than any fall of rock.

They called it the quiet. Not the ordinary hush of a winter mountain, but a thing with weight, a stillness that pressed at the ears and made men check, again and again, that they had not gone deaf. It settled over the pass in the week before solstice and it did not lift, they said, until something had been taken to pay for it.

I did not believe them. I had come up from the lowlands with a surveyor's eye and a satchel of instruments and the easy contempt of a man who has never been properly afraid. I measured the quiet. I wrote in my notebook that the snow was simply deep enough to deaden sound, that the men were lonely and given to stories, that there was nothing in the pass but rock and weather and the ordinary dark.

On the fourth night my instruments stopped.

Not broke — stopped. The needle of the barometer rested as if the air itself had agreed to hold its breath. My watch, wound that morning, showed an hour that had not yet come. And outside the cabin, in the great pressing silence, I heard, very clearly, the sound of someone setting down a heavy load in the snow and beginning, without hurry, to walk toward my door.

I have measured many things since. I have grown old at it. But I have never again written in any notebook the word "nothing", for I learned at Wolf's Head that the quiet is not the absence of a sound. It is the held breath of something deciding whether to make one.`
  },
{
    title: "Golden Hour",
    author: "Jessica Fisher",
    color: "#6b2f2a", text: "#f0e0c0",
    cover: "cover_page1.jpg",
    body:
`# The Golden Hour

	One more wedding. That’s what she’d told herself. Her portrait studio was already up and running, and she was done with the traveling and the fourteen-hour days and the family drama. Just one last wedding. 

	Jacqui checked the time on her phone for the umpteenth time and inhaled deeply. Screw it, the mindful breathing wasn’t cutting it. She caught the bartender’s eye. “Whiskey, please. Neat.”

	She normally never drank at weddings–at least not until she clocked off. But this uncertainty was doing her head in.

	She shouldn’t have agreed to the job, but it was Celia. Plus the new studio lights were expensive, and the groom was minted. Like, banking-money minted. This wedding was leaking money, from the exclusive manor-hotel venue with its manicured lawns, uniformed staff, open bar, to Celia’s dress, which Jacqui knew had been a gift from the groom’s corporate lawyer father. Celia had whispered that it cost “two months’s rent.” Who knew how much that might mean. 

	Plus, she’d known Celia since grammar school in Cork. It would be like turning down family; she’d never have heard the end of it.

	But then Celia had moved the wedding back two hours, and now Jacqui was screwed. She let the whiskey slide down her throat and its warmth seep up her spine. 

	How the hell to explain to a bride that you couldn’t take pictures during golden hour because of magic. 

	She should have cancelled. 
        ![A short caption](my_photo1.jpg)

	The last time Jacqui had shot a wedding at golden hour, the bride’s politician brother had appeared in every picture with a blurred mouth. He was arrested a week later on corruption charges, and every paper in the country had run headlines using the word ‘liar.’ Before that, it had been her own cousin’s university graduation, where he’d appeared transparent around the edges in every photo. A year later he’d abandoned medical school and cut ties with the family. Was now living in New Zealand, a diving instructor. 

	Jacqui never knew what truth might be revealed, or how cryptic or obvious it would be. She only knew she didn’t want the knowledge.

	Curse the golden hour. And curse whichever social media wedding influencer Celia was following who had no doubt insisted the perfect wedding had to have flawless photos taken in the purest light, so her skin would look magazine-cover exquisite.

	Oh, this was nuts. Why wasn’t she at home on her couch with Andy and Luna, drinking pinot and watching something benign on telly? Maybe Ted Lasso or even Breaking Bad. Something old. Something with an ending she already knew.

	The wedding planner was even now corralling the families towards the manor’s water feature. It would be fine if there was a chance in hell it would take less than twenty minutes to herd them all to one place, but wedding party guests were basically cats when it came to organization. Even now they were milling around, new ones wandering off as lost ones returned.

	Celia appeared on the grass, framed by the pristine white french doors of the bar area, which led onto the lawn. Gorgeous. And sweet. Did not deserve what was coming.

	What might be coming? Jacqui liked the revised verb. Surely there had to be a chance that it wouldn’t happen again. Surely. Oh, quit kidding yourself. This had happened too many times to pretend and in too many different contexts. The magic worked on any camera, fancy or plain, expensive or crap.

	Out there on the green, Celia was clearly at her wits’ end, searching for wayward relatives. It would be the twenty-somethings. Since they weren’t here at the bar, they were either at the hotel lounge, or in some corner having a sneaky spliff.

	The bride looked to her right, just at that moment, still framed beautifully, the golden hour just about to make its glorious appearance and transform the light into magic, figuratively. And literally.

	Jacqui raised her water glass and Celia returned an exasperated smile just as Gavin joined her. As the couple spoke, heads bent towards each other, love clear on both faces, Jacqui raised her phone and snapped a shot. Heart pounding, she checked the image. 

	On the screen, Celia was kissing air. The groom had vanished.
        ![A short caption](my_photo2.jpg)

	There on the grass, solid and substantial; in the photo, absent.

	In the years since this golden hour trouble had started, she'd seen lies, grief, ghosts and once a man whose shadow walked three feet ahead of him. She'd never seen a bride or groom simply disappear.

	“Bollocks.”

	The bartender raised her eyebrows and tilted her head towards the whiskey, suggesting another drink. 

	“I wish. But no, thanks.”

	 Maybe she could fake a robbery of all her cameras. At least for an hour. She played the scenario out in her head: she’d exit the main bar carrying all her gear, and then come back moments later claiming a theft? Right.

	She could feign illness. Some kind of sickness so debilitating that she couldn’t hold out for one hour…like a heart attack? Cue: a lifetime of guilt. Celia’s father had died of a heart attack. No, Jacqui couldn’t take the entire wedding down like that.

	There was always the truth. After all, Celia’d grown up in Cork, where every family possessed at least one story nobody could quite explain. But no. This was her husband, and her wedding day. 

	Perhaps she should check again. Jacqui slid off her barstool and approached the french doors. From the threshold, she snapped a few more of the crowd. Several of Gavin, specifically, who looked perfect in this flood of golden light. 

	She swiped through. There he was in the ceremony, saying his vows, holding the ring, kissing the bride, and walking up the aisle afterwards. All present and correct. But another swipe and there they all were, the whole wedding party, outside–all but Gavin. The groom was missing. Double bollocks.

	Scanning the shots, in case some additional disaster had yet to reveal itself to her, it didn’t appear that any other guests were affected. Thank Hecate for that.

	“I know it’s getting late. We’re almost ready, I swear.”

	Jacqui jolted. It was Celia, who’d approached on stealthy-bride Manolos. 

	“Oh–Hey. It’s fine. It’s nothing. Take your time.”

	“Is everything alright? Your expression…are the photos okay?”

	The eagerness in her bright blue eyes belied the question. Celia didn’t actually believe anything would be wrong with the pictures. This wasn’t even the right camera, just a phone. All the good, important shots would be on the expensive gear.

	“Totally fine! I was just checking–reading a text. All good.”

	Celia nodded. “Honestly, I’m losing my patience. I’m giving them five more minutes and then they just won’t be in the family photos. You know?”

	Jacqui stretched her lips into a smile she didn’t feel. Wished for another whiskey to appear in her hand. Why didn’t the magic happen like that? Why with the damn photos?

	“Jacqui, you look just like you did on the day Sean Ryan asked you to the Winter Dance. What aren’t you telling me?” Celia stepped closer, with laser focus on Jacqui’s screen. “Those are photos of today. Show me.” 

	She took the phone and peered at it. Frowned. Swiped. Swiped again, and again. Her frown deepened. 

	Jacqui winced. “I–”

	“Odd.” She swiped further back and paused. “He’s here.”

	“Yeah.”

	“But not here.”

	Jacqui shook her head.

	“It’s funny…” But Celia didn’t finish the thought. She handed Jacqui the phone and waved at the bartender. “Two whiskeys, please.”

	“Bless you.”

	“This is–” Celia bit her lip. “Come on.” 

	She marched to the bar, and Jacqui had no choice but to follow, grasping for something– anything–to say to explain the void.

	“Do you know what it means?” Celia handed Jacqui a lowball tumbler. 

	“No.” She shook her head with more certainty than she felt. “It’s the time of day. Something about this light reveals…something. I can’t even say ‘truth.’ Because I just don’t know.”

	Celia sipped her drink, thoughtful, eyes on the lawn on the other side of the french doors, where the wedding planner was gesturing like a demented traffic warden. “They’ll be waiting. I have to go back out there.” She remained seated.

	Jacqui tossed back her drink in one gulp. “We have to.” She savored the whiskey’s burn. This wasn’t the reaction she’d expected. Celia was still staring at the scene on the lawn, at Gavin. Maybe he wasn’t the doting fiance Jacqui assumed. Maybe Celia had already suspected that something wasn’t as it should be. An illness. Or an affair. Maybe she'd already spent months imagining a future without him.

	“You should go. I’ll grab my gear.”

	Celia glided across the room in that Tuula Tatsuki sheath and those Manolo Blahnik stilettos, framed in gold by the light, which was even now changing. Darkening.

	Perhaps the Golden Hour had passed. Maybe the danger was over. 

	Jacqui slipped her phone in her pocket and slung her bag over her shoulder. As she walked towards the lawn, she saw Celia take her place next to her husband, and Gavin look down at her with love. Celia didn’t look back. The light changed to blue.

	The warmth of the whiskey evaporated as a chill ran straight up her spine.`
  },
];
