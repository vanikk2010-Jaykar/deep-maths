/* The Journey of Deep Maths: 18 spreads, about a 5-minute read.
   Each entry is one spread: a picture page on the left, words on the right.
   pic: an illustration (alt: what it shows). shots: screenshots. svg: a drawing.
   wide: one picture across both pages. timeline / evidence / cards: special spreads.
   live: a link into the real site. applied: the ribbon "What I applied". */
window.BOOK = [
 {part:1,title:'A question at home'},
 {pic:'seconds',alt:'A mother in her kitchen pays a bill on her phone while her coffee steams',title:'Everything in seconds',
  text:`<p>I pay a bill in two seconds. I order groceries in ten. I book a train ticket before my coffee gets cold.</p><p>I have a master’s degree in computer applications, and I worked for two years as a maths subject matter expert.</p><p class="pull">But when my son looks up from his homework and asks “why?”, nothing is fast.</p>`},
 {pic:'questions',fit:1,alt:'A boy at his desk asks three questions in speech bubbles while his mother listens',title:'His three questions',
  text:`<ol class="qs"><li>“Why am I learning this?”</li><li>“Where will I ever use it?”</li><li>“How do I know <em>this</em> is the formula for <em>this</em> problem?”</li></ol><p>Behind them, I found three problems:</p><ol class="probs"><li><b>Study felt unconnected</b> to his world.</li><li>He understood the idea, but <b>when the question changed a little</b>, he couldn’t attempt it.</li><li>His mistakes had <b>different reasons</b>, but the help was always the same.</li></ol>`},
 {wide:'idea',alt:'Late at night, a mother has an idea at the table as a glowing circle rises between her and her son',title:'The idea',
  text:`<p>If technology could make payments easy, could it make <em>understanding</em> easier too?</p><p>Not faster answers, but a way to think: every lesson answering his three questions, every mistake getting the help <em>that</em> mistake needs.</p><p class="end">That night, Deep Maths began.</p>`},

 {part:2,title:'Learning to design'},
 {pic:'clearing',alt:'A mother and her son at a laptop, a glowing learning path running across the screen',title:'I went back to learning',
  text:`<p>I knew maths. I didn’t know how children <em>learn</em> it. So I studied three course series on Coursera, for free:</p><ul class="courses"><li><b>Instructional Design and Digital Learning Strategy</b><span>University of Illinois Urbana-Champaign</span></li><li><b>An Introduction to Learning Experience Design</b><span>University of Michigan</span></li><li><b>Digital Pedagogy and Inclusive Learning Design</b><span>University of Illinois Urbana-Champaign</span></li></ul><p>Each evening’s lesson became a way to try what I had learnt that day.</p>`},
 {svg:'addie',title:'ADDIE: a loop, not a line',
  text:`<ul class="addie"><li><b>Analyse</b> his questions, his mistakes, three problems</li><li><b>Design</b> a goal, a map of every idea, four moves per lesson</li><li><b>Develop</b> five versions</li><li><b>Implement</b> with my son, every evening</li><li><b>Evaluate</b> seven setbacks, each sending me back to Design</li></ul><p>The course taught me to analyse before building. My setbacks taught me it is a loop.</p>`,
  applied:'ADDIE, used as a loop'},
 {pic:'north',alt:'A boy with a school bag walks a winding path towards a bright star at sunrise',title:'One goal, one rule',
  text:`<blockquote>A 12-year-old who has never studied circles opens this site alone, finishes it feeling “this was easy”, and can solve every problem in the textbook, with a reason for every step.</blockquote><p>And one rule: <b>every figure is drawn from its own numbers.</b> Drag a point, and the numbers change with it, so a child can trust what they see.</p>`,
  applied:'a measurable learning goal',live:'m5-c1',liveText:'Drag a figure'},
 {timeline:[['cghome','First','A game: map, points, levels'],['v1wel','Version 1','Asha Ma’am finds your mistake'],['v2wel','Version 2','Every child learns differently'],['v3wel','Version 3','IIT Foundation from the school level'],['v4bridge','Version 4','A learning journey'],['name','Version 5','One idea at a time']],
  title:'Built again, five times',
  text:`<p>Each version kept what worked and fixed what didn’t.</p><ul class="stats"><li><b>2</b> chapters: Circles, Surface Area and Volume</li><li><b>83</b> lessons, each with a short core path</li><li><b>97</b> narrated videos</li><li><b>150</b> common mistakes, each with its fix</li></ul>`,
  bridge:'And every version failed somewhere.'},

 {part:3,title:'Seven setbacks'},
 {cards:[
   ['cghome','A game that taught nothing','Points said “right” or “wrong”, never why.','Every lesson asks the child to think before it tells.','active learning'],
   ['mistake','Same help for every mistake','His mistakes had different reasons.','Every wrong option carries its reason, and Asha Ma’am starts there.','misconception analysis'],
   ['logoideas','Looking like everyone else','Ready-made colours; a zero children read as Ø.','Indian colours, a plain zero, eight logo ideas.','design for children'],
   ['canyon','A beautiful picture that was wrong','Two bars labelled ½, one clearly longer.','Every picture checked against the maths.','accuracy in visuals'],
   ['curriculum','A reviewer’s hard questions','What comes first? Can one lucky guess be “mastered”?','A map of what each lesson needs; mastery needs two different questions.','sequencing and assessment'],
   ['refine','Too much on one screen','A lesson grew to about 20 steps.','Four moves: Wonder, Try, Why, Use, with a short core path.','cognitive load'],
   ['check','One wrong answer is too many','Some textbook answer keys were wrong.','143 questions re-solved; 24,600 checked by a program.','quality checking']],
  title:'Seven setbacks, seven changes',
  text:'Each setback was my Evaluate step, and sent me back to Design.'},

 {part:4,title:'Three problems, three designs'},
 {shots:['bigq','objects'],kick:'Problem 1 · Study felt unconnected',title:'From seeing to observing',
  text:`<p>Children <b>see</b> rotis, bangles and water tanks every day. They never <b>observe</b> them.</p><p>So every lesson opens with a real object and one big question: <b>“What shape is the label of a tin when you peel it off?”</b></p><p>The child stops seeing and starts observing. Then the maths has somewhere to live.</p>`,
  applied:'learning from real-world context',live:'sav7-m5-c1',liveText:'See a lesson open'},
 {svg:'trap',kick:'Problem 2 · When the question changes',title:'He knew both ideas',
  text:`<p>Two trapezium questions. Both gave the area and the altitude.</p><p>The first asked for the sum of the bases. <b>He solved it.</b></p><p>The second said the bases were in the ratio 2 : 3, and asked for each base. He found the sum, then stopped: <b>“How do I find the bases?”</b></p><p class="pull">He knew ratios. He couldn’t <em>connect</em> two ideas.</p>`},
 {svg:'parts',kick:'Problem 2 · When the question changes',title:'Find the missing part',
  text:`<ol class="steps"><li><b>Connect</b> each part of the figure to its place in the formula.</li><li><b>Find</b> the part that is missing.</li><li><b>Finish</b> with the other idea, here the ratio.</li></ol><p>Every lesson now has a <b>clue words</b> step: the words in a question that point to a rule, and the part it is asking for.</p>`,
  applied:'scaffolding from parts to the whole',live:'m3-c2',liveText:'Try a lesson'},
 {pic:'mistake',alt:'A mother teaches a small class; each child has a different thought bubble above their head',kick:'Problem 3 · Same help for every mistake',title:'Different mistakes, different help',
  text:`<p>In most sums, the radius is given. So when a question gave the <b>diameter</b>, my son took it as the radius anyway.</p><p>Other times he hadn’t understood the idea, or hadn’t read the question carefully.</p><p class="pull">Different reasons. Why should the explanation be the same?</p>`},
 {shots:['arjun','v2think'],caps:['She reads which answer you chose','Then she thinks it through with you'],kick:'Problem 3 · Same help for every mistake',title:'Meet Asha Ma’am',
  text:`<p>Every wrong option carries its reason. Asha Ma’am starts from <em>that</em> reason: “What does the question give you, the radius or the diameter?”</p><p>A trusted voice who never gets tired of questions, at nine at night or for the fifth time, and never makes a child feel small.</p><p class="note">The website checks every answer, not Asha Ma’am. She supports the teacher; she does not replace her.</p>`,
  applied:'misconception analysis',live:'asha',liveText:'Ask Asha Ma’am'},
 {shots:['label','drawc'],kick:'All three problems',title:'Show the thinking',
  text:`<p>A child can pick the right answer and still not know where the chord is.</p><p>So children <b>drag each word</b> onto the figure, and <b>draw the question</b> themselves before solving it.</p><p>The site checks the thinking: is 6 cm really at 90° to the chord?</p>`,
  applied:'making thinking visible',live:'m3-c2',liveText:'Try Label it'},

 {part:5,title:'What it achieved'},
 {evidence:1,title:'How I checked Deep Maths',
  text:`<dl class="ev"><dt>Checked by programs</dt><dd>Before every update, a test opens all 181 pages and stops at any error. Another checks the 24,600 questions the site makes.</dd><dt>Checked by working</dt><dd>I re-solved all 143 textbook questions; wrong answer keys are fixed, with a note. Every figure is computed from its numbers.</dd><dt>Checked by reading</dt><dd>I read every step of all 83 lessons.</dd></dl>`},
 {pic:'answered',fit:1,alt:'The boy and his mother, now with a green tick in each of his three speech bubbles',title:'What I understood, and what it did',
  text:`<p>I studied curriculum design and instructional design until I understood how they work, well enough to use them with confidence.</p><p>Then I used them for one child.</p><p class="pull">My son understood. That was my aim, and it was achieved.</p>`},
 {pic:'iit',alt:'A boy climbs colourful building blocks up a hill towards a lighthouse',title:'To you, at home',
  text:`<p>If you are at home with a degree, a skill, and a child who asks “why?”, your question is the start of something.</p><p>I had a few hours a day, my son’s questions, and the patience to begin again after every setback.</p><blockquote>I brought the maths and the teaching. AI helped me build it faster. Every decision, and every check, was mine.</blockquote>`},
 {wide:'nextchapter',alt:'Two children explore shapes together at a table while the mother watches from the doorway',title:'The journey continues',
  text:`<ul><li>Next, a teacher’s view of every child’s thinking.</li><li>Then new chapters: algebra, arithmetic and trigonometry.</li></ul><p class="end">It began with a question at home. It continues with every child who asks “why?”</p>`}
];
