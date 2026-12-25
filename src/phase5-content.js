import {DETAILED_PAGES} from './detailed-art.js';
import {ADVANCED_PAGES} from './advanced-art.js';
const b={ocean:'how-to-draw-everything-ocean',kawaii:'how-to-draw-kawaii',chibi:'how-to-draw-everything-chibi',fashion:'how-to-draw-fashion',vehicles:'how-to-draw-vehicles',winter:'how-to-draw-winter-things',cozy:'cozy-love-valentines-coloring-book',car:'cool-car-wheels-coloring-book',kpop:'k-pop-warrior-coloring-book'};
export const collections=[
 {id:'ocean',title:'Ocean wonders',theme:'Ocean',description:'Sea creatures, underwater gardens and sunny beach-day sketches.',books:[b.ocean],cover:'ocean-reef',color:'#cce9ed'},
 {id:'kawaii',title:'Cute & kawaii',theme:'Kawaii',description:'Sweet treats, tiny animals and imaginative little characters.',books:[b.kawaii,b.chibi],cover:'kawaii-bakery',color:'#f7d0df'},
 {id:'fashion',title:'Fashion & fantasy',theme:'Fashion',description:'Sketch accessories, explore patterns and experiment with expressive color.',books:[b.fashion,b.kpop],cover:'fashion-studio',color:'#e4d8f3'},
 {id:'vehicles',title:'Things that go',theme:'Vehicles',description:'Road trips, vehicles and adventures beyond the stars.',books:[b.vehicles,b.car],cover:'space-adventure',color:'#f9e4a8'},
 {id:'seasonal',title:'Seasonal magic',theme:'Seasonal',description:'Snowy afternoons, thoughtful handmade cards and holiday traditions.',books:[b.winter,b.cozy],cover:'winter-village',color:'#d8e7ed'},
 {id:'nature',title:'Artful nature',theme:'Nature',description:'Flowers, animals, intricate botanical motifs and calm coloring moments.',books:[b.chibi,b.cozy],cover:'enchanted-garden',color:'#d8e7d0'},
 {id:'new',title:'Latest in our collection',theme:'All themes',description:'Discover the three most recently added drawing books in our studio catalog.',books:[b.winter,b.fashion,b.kawaii],cover:'art-nouveau-butterfly',color:'#f4d8b0'}
];
const lesson=(id,title,theme,book,level,ages,minutes,description,steps,layers)=>({id,title,theme,book,level,ages,minutes,description,steps,layers,type:'Drawing lesson'});
export const lessons=[
 lesson('sea-turtle','Draw a sea turtle','Ocean',b.ocean,'Beginner','5–10',12,'Build a swimming turtle from a shell, curved flippers and a gentle face.',[
  'Start with a wide oval for the shell. Leave room at the right for the head.',
  'Add a rounded head, two long front flippers, two smaller rear flippers and a little tail.',
  'Draw the shell border and arrange five shell plates inside. Add the eye and a small smile.',
  'Add curved scale marks and a few sea bubbles. Change the shell pattern in your own sketch.'
 ],[
 '<path d="M57 93C53 53 86 36 128 41C175 46 193 73 180 113C170 145 122 155 84 137C65 128 57 111 57 93Z"/>',
 '<path d="M178 75C201 54 228 70 226 92C223 111 197 115 180 107M63 75Q37 46 19 61Q29 88 56 99M80 135Q60 164 40 154Q43 130 61 118M146 143Q165 173 184 161Q174 137 166 130M118 41Q139 17 156 29Q155 38 151 45M58 106Q36 110 26 101Q43 99 57 96"/>',
 '<path d="M71 93C67 67 89 49 126 53C164 57 181 78 167 111C155 133 122 142 93 126C80 119 73 107 71 93Z M126 53L113 79L139 98L167 88M113 79L89 69M139 98L120 126L93 126M120 126L132 139M113 79L105 104L71 93M105 104L139 98M105 104L120 126M214 95Q206 101 198 96"/><circle cx="211" cy="83" r="3.5" fill="#282320"/>',
 '<path d="M28 65q13 5 18 16M51 145q9-7 15-11M171 154q-4-10-10-17M143 31l-6 8M190 84q6-6 12-4M187 104l8 3M79 100q3 8 7 12"/><circle cx="229" cy="35" r="8"/><circle cx="208" cy="22" r="4"/><circle cx="235" cy="54" r="4"/>'
 ]),
 lesson('jellyfish','Draw a jellyfish','Ocean',b.ocean,'Beginner','5–10',10,'Sketch a floating jellyfish with wavy ribbons and patterned bell.',[
 'Sketch a broad dome with a soft scalloped lower edge.','Draw five long wavy tentacles from the underside.','Add an inner curve, a friendly face and two little cheeks.','Decorate the bell with dots and rings. Try longer or shorter tentacles.'
 ],[
 '<path d="M49 88C43 39 79 20 127 20C175 20 211 44 201 88Q187 103 172 90Q154 105 137 92Q118 105 102 92Q82 106 65 91Q55 97 49 88Z"/>',
 '<path d="M67 94Q47 122 75 145T68 184M95 97Q122 120 91 144T99 183M123 98Q108 119 132 142T127 186M151 97Q175 121 148 146T158 183M179 96Q159 118 184 142T181 178"/>',
 '<path d="M56 76Q127 49 195 76M117 77Q126 86 135 77"/><circle cx="101" cy="70" r="4" fill="#282320"/><circle cx="151" cy="70" r="4" fill="#282320"/><ellipse cx="86" cy="82" rx="5" ry="3"/><ellipse cx="166" cy="82" rx="5" ry="3"/>',
 '<path d="M84 47q5-12 19-12M156 37q14 4 21 15M74 111q8 2 8 10M136 151q7 8 4 17M165 111q-6 5-3 10"/><circle cx="125" cy="40" r="7"/><circle cx="224" cy="113" r="8"/><circle cx="22" cy="63" r="5"/><circle cx="215" cy="31" r="4"/>'
 ]),
 lesson('lighthouse','Draw a seaside lighthouse','Ocean',b.ocean,'Intermediate','8–12',18,'Practice simple perspective, stripes and a small coastal landscape.',[
 'Draw a tall tapered tower and a broad base. Keep the sides gently slanted.',
 'Add a lantern room, balcony and roof. Sketch a hill below the tower.',
 'Divide the tower into curved stripes. Add window panes, a door and stones.',
 'Draw rolling waves, birds and your own beam of light. Invent a weather scene.'
 ],[
 '<path d="M94 64H155L179 163H70Z M59 163H190V172H59Z"/>',
 '<path d="M83 58H166V65H83Z M91 58V34H158V58M80 34L125 13L169 34Z M125 13V7M43 173Q75 154 112 175Q145 151 205 173L226 187H23Z"/>',
 '<path d="M90 81Q125 91 164 81M83 109Q125 120 171 109M76 139Q125 151 176 139M106 163V146Q124 132 143 146V163M108 34V58M125 34V58M143 34V58M91 46H158M113 146H136M50 177l15 3M181 177l15 3"/>',
 '<path d="M26 45Q36 37 46 45Q55 37 65 45M185 20Q195 12 205 20Q215 12 225 20M5 192Q26 180 47 192T89 192T131 192T173 192T215 192M170 42L240 30M170 53L240 65"/>'
 ]),
 lesson('woodland-fox','Draw a woodland fox','Kawaii',b.chibi,'Beginner','6–10',15,'Use curved shapes and pointed ears to create a curious little woodland friend.',[
 'Draw a rounded triangular head with soft cheeks. Add two tall ears.',
 'Sketch a small sitting body and a large curled tail. Place two paws below the chest.',
 'Add inner ears, gentle eyes, a nose, a chest patch and the white tail tip.',
 'Draw tufts and leaves around the fox. Change the ears or tail to invent a new friend.'
 ],[
 '<path d="M62 68L48 20Q77 24 98 44Q126 32 153 44Q176 24 203 20L188 68Q195 95 172 109Q127 135 83 109Q58 94 62 68Z"/>',
 '<path d="M94 117Q80 136 88 163Q116 179 158 168Q179 153 157 116M158 152Q197 130 210 97Q247 130 219 167Q195 186 155 168M100 167V180H119V170M135 170V180H153V168"/>',
 '<path d="M62 33L86 49L70 61ZM189 33L165 49L181 61ZM72 79Q95 66 125 102Q156 66 181 79M106 90Q113 83 120 90M136 90Q143 83 150 90M121 103Q127 97 133 103L127 109ZM127 109V115M120 117Q127 124 134 117M104 122Q125 145 146 122M206 113Q215 124 221 139M118 170l-8 6M143 170l8 6"/>',
 '<path d="M39 169Q24 140 42 137Q58 137 52 158M40 157L56 177M215 178Q230 151 241 160Q247 171 232 177M66 121l-9 4M58 129l13-2M181 116l13 2M185 124l9 5"/>'
 ]),
 lesson('cupcake','Draw a bakery cupcake','Kawaii',b.kawaii,'Beginner','6–10',12,'Practice a fluted wrapper, soft frosting and a tiny decorative topping.',[
 'Start with a trapezoid wrapper and a gently curved rim.',
 'Build three layers of soft frosting, each narrower than the one below.',
 'Add wrapper folds and a strawberry on top. Give the wrapper a tiny face.',
 'Decorate with sprinkles, dots and a plate. Invent a new cupcake flavor.'
 ],[
 '<path d="M63 118Q125 108 187 118L172 175Q125 185 78 175ZM63 118Q125 135 187 118"/>',
 '<path d="M63 118Q38 103 67 86Q50 66 87 57Q76 36 106 31Q117 15 137 31Q162 34 159 53Q194 55 183 80Q211 96 187 118M67 86Q108 98 156 83M87 57Q123 68 159 53M106 31Q124 42 137 31"/>',
 '<path d="M81 128L92 169M105 131L112 175M145 131L138 175M169 128L161 169M113 151Q125 164 137 151M122 26Q109 7 126 8Q139 4 145 18Q136 30 122 26ZM125 8l-5-6M126 8l6-6"/><circle cx="108" cy="145" r="2.5" fill="#282320"/><circle cx="142" cy="145" r="2.5" fill="#282320"/>',
 '<path d="M89 75l5 4M176 100l-7 3M117 65l4-5M146 45l4 4M78 101l6-5M142 95l5 3M89 55l4-3M68 178Q27 186 57 192Q125 199 193 192Q220 187 180 179"/>'
 ]),
 lesson('tote-bag','Draw a patterned tote bag','Fashion',b.fashion,'Intermediate','8–12',18,'Design a bag silhouette, realistic handles and an original repeat pattern.',[
 'Draw a slightly tapered bag with a rounded base.',
 'Add two handles with parallel curves and a front pocket.',
 'Draw stitching, reinforced handle tabs and a small clasp.',
 'Fill the pocket with a repeat pattern. Invent your own badge or stripes.'
 ],[
 '<path d="M57 66H193L183 172Q125 190 67 172ZM57 66Q125 76 193 66"/>',
 '<path d="M80 66V48Q81 8 125 8Q169 8 170 48V66M92 67V48Q93 20 125 20Q157 20 158 48V67M86 107H164V156Q125 168 86 156Z"/>',
 '<path stroke-dasharray="3 5" d="M64 77L74 166Q125 182 176 166L186 77M92 114H158V151Q125 161 92 151Z"/><path d="M77 61H95V91H77ZM155 61H173V91H155ZM106 110Q125 118 144 110"/><circle cx="125" cy="117" r="3"/>',
 '<path d="M102 128q8-11 16 0q-8 12-16 0ZM132 128q8-11 16 0q-8 12-16 0ZM117 144q8-11 16 0q-8 12-16 0ZM44 104l-9 16 10 4-12 14M206 103l9 16-10 4 12 14"/>'
 ]),
 lesson('moon-rocket','Draw a moon rocket','Vehicles',b.vehicles,'Intermediate','8–12',18,'Explore symmetry, panels and the details of an imaginative space vehicle.',[
 'Sketch a long central rocket body ending in a pointed nose.',
 'Add the two side fins, bottom engine and a tall window.',
 'Draw a band, rivets and panel lines. Put a small planet inside the window.',
 'Add stars, exhaust and a lunar horizon. Give your rocket a new emblem.'
 ],[
 '<path d="M125 11Q78 44 82 121L94 145H156L168 121Q172 44 125 11Z"/>',
 '<path d="M83 100Q53 108 45 154L94 145M167 100Q197 108 205 154L156 145M101 145L94 160H156L149 145M119 53Q125 48 131 53Q148 62 148 81Q148 101 125 101Q102 101 102 81Q102 62 119 53Z"/>',
 '<path d="M92 39Q125 49 158 39M83 114Q125 122 167 114M106 149H144M116 75Q128 64 139 78Q141 91 125 94Q108 90 112 79M111 84Q125 77 141 83"/><circle cx="92" cy="125" r="2"/><circle cx="158" cy="125" r="2"/><circle cx="125" cy="128" r="2"/>',
 '<path d="M108 162Q95 184 113 195L125 176L137 195Q155 184 142 162M19 37l3 10 10 3-10 3-3 10-3-10-10-3 10-3ZM224 25l3 9 8 3-8 3-3 9-3-9-8-3 8-3ZM25 191Q49 175 73 190M175 191Q195 172 222 190"/><circle cx="193" cy="66" r="14"/><path d="M182 65q15-5 24 5"/>'
 ]),
 lesson('snowman','Draw a winter snowman','Seasonal',b.winter,'Beginner','5–10',12,'Stack soft shapes, add winter clothes and design a small snowy scene.',[
 'Start with a round head and a larger snowball body.',
 'Add a top hat, scarf and two branch arms.',
 'Draw a carrot nose, eyes, smile, buttons and scarf stripes.',
 'Add snowflakes, stitch marks and a little snowdrift. Invent a winter accessory.'
 ],[
 '<path d="M92 81C79 63 90 35 125 35C160 35 171 63 158 81Q188 106 180 143Q171 181 125 181Q79 181 70 143Q62 106 92 81Z"/>',
 '<path d="M82 33H168V42H82ZM96 33L90 6H160L154 33M91 82Q125 91 159 82L164 95Q132 104 96 95ZM148 98L167 130L151 139L135 102M76 110L43 83L32 61M43 83L23 77M174 110L207 83L218 61M207 83L227 77"/>',
 '<path d="M126 60L160 67L126 74ZM112 78Q125 86 139 78M97 23H154M105 86l3 10M123 89l3 10M150 87l3 10M145 112l13-6M150 124l13-6"/><circle cx="111" cy="57" r="3" fill="#282320"/><circle cx="139" cy="57" r="3" fill="#282320"/><circle cx="125" cy="120" r="4"/><circle cx="125" cy="141" r="4"/><circle cx="125" cy="159" r="4"/>',
 '<path d="M17 175Q45 164 72 175M178 175Q207 161 235 174M30 28v22M20 34l20 10M20 44l20-10M210 25v22M200 31l20 10M200 41l20-10M154 133l-3 4M159 130l-3 5"/>'
 ])
];
export function lessonSvg(lesson,step=4,colored=false){
 const layers=lesson.layers.slice(0,step).map((layer,i)=>'<g stroke="'+(step===4||i===step-1?'#29241f':'#77716e')+'" stroke-width="'+(i===step-1?'2.8':'2.25')+'" stroke-linecap="round" stroke-linejoin="round" fill="none">'+layer+'</g>').join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 202" width="250" height="202"><rect width="250" height="202" fill="white"/>'+layers+'</svg>';
}
const themes={'winter-village':'Seasonal','ocean-reef':'Ocean','kawaii-bakery':'Kawaii','fashion-studio':'Fashion','space-adventure':'Vehicles','enchanted-garden':'Nature','lotus-mandala':'Nature','moonlit-owl':'Nature','koi-lotus-pond':'Ocean','art-nouveau-butterfly':'Fashion','royal-peacock':'Fashion','enchanted-elephant':'Nature'};
export const coloringResources=Object.entries({...DETAILED_PAGES,...ADVANCED_PAGES}).map(([id,v])=>({id,title:v.title,theme:themes[id],book:v.book,level:ADVANCED_PAGES[id]?'Advanced':'Detailed',ages:ADVANCED_PAGES[id]?'Teens & adults':'Kids & up',minutes:ADVANCED_PAGES[id]?35:20,description:v.caption,type:'Coloring page',art:id}));
export const worksheets=[
 {id:'palette-play',title:'Three-color palette lab',theme:'Nature',book:b.cozy,level:'Beginner',ages:'Kids & up',minutes:15,description:'Plan three colors, try light and dark versions, then apply them to a miniature motif.',type:'Creative worksheet',art:'lotus-mandala',task:'Choose three colors. Fill the swatches, make one lighter and darker version of each, then color the motif using only your palette.'},
 {id:'reef-story',title:'Create an ocean story',theme:'Ocean',book:b.ocean,level:'Intermediate',ages:'Kids & up',minutes:25,description:'Invent a sea creature, its home and a tiny adventure in a three-panel storyboard.',type:'Creative worksheet',art:'ocean-reef',task:'Draw a character in panel 1, a place it explores in panel 2, and a surprising discovery in panel 3. Add a title and a detail that links all three.'},
 {id:'pattern-lab',title:'Design your own repeat pattern',theme:'Fashion',book:b.fashion,level:'Intermediate',ages:'8–12',minutes:20,description:'Try four motifs and turn one into an original repeating fabric design.',type:'Creative worksheet',art:'fashion-studio',task:'Invent four small motifs. Choose one, repeat it in the large grid, change every second motif, and name your new fabric.'},
 {id:'winter-card',title:'Make a winter greeting card',theme:'Seasonal',book:b.winter,level:'Beginner',ages:'Kids & up',minutes:20,description:'Create a personal greeting card using an original studio motif and room for your own greeting.',type:'Creative worksheet',art:'winter-village',task:'Color the picture, add your own winter details, write a greeting in the blank area and fold the page along the dashed line.'}
];
export const resources=[...coloringResources,...lessons,...worksheets];
const article=(id,title,category,description,art,book,resource,sections,minutes)=>({id,title,category,description,art,book,resource,sections,minutes});
export const articles=[
 article('start-with-shapes','Start drawing with simple shapes','Drawing Tutorials','Turn circles, ovals and triangles into an expressive character without chasing perfection.','enchanted-garden',b.chibi,'woodland-fox',[
 ['Look for the big shape first','Before drawing a face or tiny details, look for the biggest shape. A fox head can become a softly rounded triangle; the body can be a smaller oval. Draw lightly so you can change the proportions. Try three versions: tall, wide and tiny.'],
 ['Build from large to small','Place the ears, paws and tail next. Compare their position with the outline instead of measuring every line. Only after the silhouette feels right, add the eyes and chest patch. Use an eraser to tidy construction marks.'],
 ['Make one deliberate change','Once the practice version is finished, draw another with a different ear angle or tail curve. Notice how a single change affects the character. This is creative practice, not a test of copying perfectly.']
 ],4),
 article('ocean-sketch-adventure','An ocean sketch adventure','Drawing Tutorials','Combine a swimming creature, its habitat and a few tiny details into an underwater story.','ocean-reef',b.ocean,'sea-turtle',[
 ['Build the main character','Draw the shell first, then head and flippers. Put your turtle off-center instead of filling the whole page. Leave enough blank space to show where it is going.'],
 ['Make the habitat tell a story','Use wide repeating curves for sea grass, branching lines for coral and small circles for bubbles. Overlap objects carefully: nearer objects can be larger and hide part of the shapes behind them.'],
 ['Create a new scene','Try three different settings: daytime reef, quiet sandy floor and a mysterious cave. Choose an accent color that appears in each scene. Add a little detail, like a shell or a trail of bubbles, to show what your turtle is discovering.']
 ],5),
 article('colored-pencil-layers','Build beautiful colored-pencil layers','Coloring Tips','Use gentle pressure and thin layers to add depth while keeping fine outlines readable.','koi-lotus-pond',b.ocean,'koi-lotus-pond',[
 ['Make a small test strip','Start with a scrap of the same paper. Use the side of the pencil and light pressure to create an even base. Add a second layer in the opposite direction. Notice the paper grain before pressing harder.'],
 ['Choose a light direction','Imagine sunlight from the upper left. Leave that side lighter and build more layers at the opposite edge. For a leaf, darken the center vein and the tucked-away parts rather than outlining the entire shape heavily.'],
 ['Keep fine details clear','Alternate between large shapes and small details. A sharp point is useful for scales and petals, but blunt pressure can damage delicate paper. Try the colored pencil material in Coloring Room to compare textures before practicing on a printout.']
 ],5),
 article('marker-paper-guide','Choose materials for your coloring page','Coloring Tips','Learn when pencils, crayons and markers are useful, with a practical paper test.','fashion-studio',b.fashion,'fashion-studio',[
 ['Start with what you have','For small printed pages, pencils are a flexible starting point. Crayons fill large shapes quickly. Marker types differ: test your particular tool and paper instead of assuming a book is suitable for wet media.'],
 ['Test before coloring a book','Draw the same three marks on a spare printout: a single line, two overlapped layers, and a small filled square. Wait for the ink to dry. Check the back and place a protective sheet below if you use markers.'],
 ['Choose a finish for the picture','Watercolor effects need suitable paper; a digital simulation does not require wet paper. Use pencils for small patterns, crayons for broad soft textures, and a light color base with a darker accent. For kids, choose age-appropriate materials and follow the manufacturer’s guidance.']
 ],5),
 article('three-color-challenge','Try the three-color challenge','Color Palettes','A small palette can make a busy illustration feel surprisingly cohesive.','lotus-mandala',b.cozy,'palette-play',[
 ['Pick a main, a supporting and an accent color','Choose a color for the largest shapes, another for secondary shapes, and a third to use sparingly. Test the whole trio on the printable swatch sheet. For example, try ocean blue, seafoam and warm gold.'],
 ['Use variation, not more colors','Mix lighter and darker versions of your three picks. In the digital Coloring Room, choose a solid color first, then try a gradient between two related tones. On paper, vary your pencil pressure.'],
 ['Review before the last accent','Stand back or zoom out. If one corner looks much heavier than the rest, repeat a tiny bit of the accent in another area. Keep enough blank or light space to let the design breathe.']
 ],4),
 article('warm-cool-palettes','Warm and cool colors in a scene','Color Palettes','Give a picture a sunny, calm or magical mood by planning a small color story.','winter-village',b.winter,'winter-village',[
 ['Choose the mood before the color','Warm yellows, peach and reds can suggest a candlelit room. Blue, mint and lavender can suggest a cool morning. Neither family is limited to one mood: test a few versions on a spare sketch.'],
 ['Separate objects from the setting','Give nearby shapes slightly stronger contrast and use quieter colors in the distance. A warm window against a cool snowy street can guide your eye without making every object bright.'],
 ['Try a second version','Color two copies of the same picture: one warm and one cool. Compare the focal point, the lightest shape and the darkest area. Keep the version that tells the story you want.']
 ],4),
 article('make-a-folded-card','Turn your artwork into a handmade card','Creative DIY','A printable, pencil and folded sheet can become a personal seasonal gift.','winter-village',b.winter,'winter-card',[
 ['Choose your picture and format','Print the greeting-card worksheet at actual size on a paper your printer accepts. Check the margins before decorating it. Keep the message area clear so it has plenty of room.'],
 ['Color the main image','Start with the largest shapes. Repeat one color in the corners and choose a contrasting accent for the most important detail. Try adding your own stars, snowflakes or a little character rather than covering the whole picture with decorations.'],
 ['Fold, write and give','Fold on the dashed line after everything is dry. Write a short message inside. If you use scissors, help younger artists as needed. You can also leave the picture unfolded as a miniature poster.']
 ],5),
 article('creative-afternoon','Plan a screen-free creative afternoon','Creative DIY','Make a small art session feel manageable, with a choice of story, drawing and coloring activities.','kawaii-bakery',b.kawaii,'reef-story',[
 ['Make a little creative station','Set up a clean table with a few pencils, an eraser, paper and a choice of two activities. Avoid preparing so many options that choosing becomes the whole project.'],
 ['Start with a ten-minute prompt','Try a four-step drawing lesson, then change one feature. If a child prefers coloring, offer a detailed scene and a three-color palette. Let them pause or switch if the challenge gets frustrating.'],
 ['Create a tiny exhibition','At the end, invite each artist to share one thing they liked about their work. Put the pages on a shelf or in a folder instead of grading them. You can use the free studio activities again on another day.']
 ],4)
];
export const giftIdeas=[
 {title:'Little ocean explorers',description:'Ages 5–10: four-step sea-creature lessons and a free reef activity.',book:b.ocean,resource:'sea-turtle',color:'#cce9ed'},
 {title:'Future fashion designers',description:'Ages 8–12: draw clothes and accessories, then test an original fabric pattern.',book:b.fashion,resource:'pattern-lab',color:'#f7d0df'},
 {title:'Kawaii character fans',description:'Ages 8–12: cute characters and a playful bakery drawing activity.',book:b.kawaii,resource:'cupcake',color:'#f9e4a8'},
 {title:'Things that go',description:'For vehicle lovers: step-by-step vehicles and an imaginative moon rocket.',book:b.vehicles,resource:'moon-rocket',color:'#d8e7ed'},
 {title:'Cozy winter afternoons',description:'A winter drawing book and a homemade greeting card project.',book:b.winter,resource:'winter-card',color:'#e4d8f3'},
 {title:'Coloring time together',description:'An artful coloring gift and a three-color challenge for a creative afternoon.',book:b.cozy,resource:'palette-play',color:'#d8e7d0'}
];
export const resourceRoute=r=>r.type==='Drawing lesson'?'learn/'+r.id:'printables/'+r.id;
export const extraRoutes=['collections','printables','learn','journal','gift-guide',...collections.map(c=>'collections/'+c.id),...resources.map(resourceRoute),...articles.map(a=>'journal/'+a.id)];
export function resourceImage(r){return r.type==='Drawing lesson'?'/assets/lessons/'+r.id+'-4.svg':'/assets/art/'+r.art+'-line.svg';}
export function resourceMetadata(route){
 if(route==='collections')return ['Explore Creative Book Collections','Discover original HomePilato book collections by theme.','/assets/social/ocean-reef.png'];
 if(route==='printables')return ['Free Printable Coloring Pages and Worksheets','Download original free A4 or US Letter coloring, drawing and creative worksheets.','/assets/social/ocean-reef.png'];
 if(route==='learn')return ['Learn to Draw Step by Step','Explore eight original illustrated drawing tutorials and free printable practice worksheets.','/assets/social/sea-turtle.png'];
 if(route==='journal')return ['Creative Journal – Drawing and Coloring Ideas','Read practical drawing tutorials, coloring tips, palette ideas and creative DIY guides.','/assets/social/kawaii-bakery.png'];
 if(route==='gift-guide')return ['Creative Gift Guide','Find drawing and coloring books and free activities by interest.','/assets/social/fashion-studio.png'];
 const c=collections.find(c=>route==='collections/'+c.id);if(c)return [c.title+' Collection',c.description,'/assets/social/'+c.cover+'.png'];
 const r=resources.find(x=>resourceRoute(x)===route);if(r)return [r.title+' – Free '+r.type,r.description,'/assets/social/'+r.id+'.png'];
 const a=articles.find(x=>route==='journal/'+x.id);if(a)return [a.title,a.description,'/assets/social/'+a.art+'.png'];
 return null;
}
export const packs=[
 {id:'detailed',title:'Detailed scenes',description:'Six original scenic coloring activities.',items:coloringResources.filter(r=>r.level==='Detailed')},
 {id:'advanced',title:'Advanced art',description:'Six intricate ornamental coloring activities.',items:coloringResources.filter(r=>r.level==='Advanced')},
 {id:'drawing-lessons',title:'Drawing practice',description:'Eight four-step drawing lessons with practice space.',items:lessons},
 {id:'creative-projects',title:'Creative projects',description:'Four art projects, from palettes to storytelling.',items:worksheets}
];
