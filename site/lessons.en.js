// English lessons. Same structure as lessons.js. [[id]] or [[id|shown text]] becomes a tappable term; ids live in terms.js.
{
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const P = (text, label = 'Copy this and paste it to the AI') => `<div class="prompt"><div class="ph"><span>${label}</span><button type="button" data-copy>Copy</button></div><pre>${esc(text.trim())}</pre></div>`;
  const pick = (kind, names, parts) => `<div class="pick" data-kind="${kind}"><div class="tabs" role="group" aria-label="${kind === 'tool' ? 'Pick your AI' : 'Pick your computer'}">${names.map(([k, n]) => `<button type="button" data-pick="${kind}:${k}">${n}</button>`).join('')}</div>${names.map(([k, n], i) => `<div class="pane" data-pane="${k}"><p class="pname">${n}</p>${parts[i]}</div>`).join('')}</div>`;
  const TOOL = (gpt, claude) => pick('tool', [['gpt', 'ChatGPT'], ['claude', 'Claude']], [gpt, claude]);
  const OS = (mac, win) => pick('os', [['mac', 'Mac'], ['win', 'Windows']], [mac, win]);
  const DO = (...s) => `<ol class="steps">${s.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const UL = (...s) => `<ul>${s.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const NOTE = (t, h) => `<aside class="note"><b>${t}</b>${h}</aside>`;
  const WARN = (t, h) => `<aside class="note warn"><b>${t}</b>${h}</aside>`;
  const STUCK = (...qa) => `<h2>If you get stuck</h2>${qa.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`;
  const DEMO = (v, cap) => `<figure class="demo"><iframe src="examples/en-v${v}.html" title="What's for dinner, version ${v}" loading="lazy"></iframe><figcaption>${cap}</figcaption></figure>`;
  const W = name => `<div class="widget" data-widget="${name}"></div>`;
  const TBL = (head, rows) => `<table class="stack"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const EN = window.EN = {};

  EN.PARTS = [
    ['Get to know computers and AI', 'Nothing to install yet. Learn the words you are about to need.'],
    ['Make your first little tool', 'Build "What\'s for dinner" by chatting, and open it on your own computer.'],
    ['Let an AI agent do the work', 'Let AI change your files directly, and learn to steer it, save your work and go live.'],
    ['What comes next', 'Connect AI to other tools and choose your next project.'],
  ];

  EN.LESSONS = [
  { part: 0, title: 'What is vibe coding?', goal: 'Know what you will make here, and tell a program, an app and a website apart.', html: `
<p>Computers do exactly what they are told, but they never guess what you meant. To get one to do something, you give it a list of instructions. That list is a [[program]], and the text it is written in is called [[code]]. Writing it used to take years of study.</p>
<p>Now you can tell an AI what you want in everyday language and let it write the code. You look at the result, say what is wrong, and it tries again. That is [[vibecoding|vibe coding]].</p>
${NOTE('Where the name comes from', '<p>AI researcher Andrej Karpathy used it in February 2025 to describe going with the flow so completely that he almost forgot the code was there. Collins Dictionary made it their word of the year for 2025.</p>')}
<h2>Three words people mix up</h2>
${UL('[[app|App]]: a piece of [[software]] you open and use, like a calculator.', '[[website|Website]]: pages on the internet that you open in a [[browser]].', '[[url|URL]]: the address of a page. Type it in and the browser takes you there.')}
<p>In this course you will make a small web page that does something useful. It is the easiest place to start: no approval, no fee, and it opens the moment it is done.</p>
<h2>What you are going to make</h2>
<p>"What's for dinner": press a button and it picks a meal for you. This is version 1. Go ahead and try it.</p>
${DEMO(1, 'An example of version 1. Yours will look different, and that is fine.')}
<h2>Going by feel still means checking</h2>
<p>For a toy that only you use, going by feel is fine. Once other people use it, or it stores their information or involves money, you have to check what the AI made. This course shows you how to do that without reading code.</p>`,
    quiz: [
      ['You ask an AI to make a countdown page, try it out, then ask for bigger numbers. What are you doing?', ['Vibe coding', 'Installing an app', 'Setting up a browser'], 0, 'You describe, look at the result and ask for changes. That is vibe coding.'],
      ['Which one of these is a browser?', ['Safari', 'https://example.com', 'A photo'], 0, 'Safari is an app that opens websites. Something starting with https:// is an address.'],
    ] },
  { part: 0, title: 'Files, folders and paths', goal: 'Create a folder for your project and read the last part of a file name.', html: `
<p>Everything you make ends up as a file on your computer. Not being able to find a file is what trips up beginners most, so it is worth a few minutes now.</p>
${UL('[[file|File]]: one piece of content with its own name. A photo is a file, and so is a document.', '[[folder|Folder]]: a box that holds files. You can put boxes inside boxes.', '[[ext|File extension]]: the dot and letters at the end of a name, which say what kind of file it is. <code>.jpg</code> is a photo and <code>.html</code> is a web page.', '[[path|Path]]: the address of a file, written from the outside in, with slashes in between.')}
<h2>Make a folder for your project</h2>
${OS(DO('Hold Control and click an empty spot on your desktop, then choose <b>New Folder</b>.', 'Name it <code>dinner</code>, all lowercase, with no spaces.'), DO('Right-click an empty spot on your desktop, choose <b>New</b>, then <b>Folder</b>.', 'Name it <code>dinner</code>, all lowercase, with no spaces.'))}
${NOTE('Why lowercase and no spaces', '<p>Some coding tools stumble over spaces in names. Simple lowercase names save you from a lot of puzzling errors. Also, code always has to be saved as [[plaintext]], so do not use Word for it.</p>')}
<h2>Show file extensions</h2>
<p>Your [[os]] may hide extensions. You then think a file is called <code>index.html</code> when it is really <code>index.html.txt</code>. Turn them on now and save yourself the trouble.</p>
${OS(DO('Click your desktop, then click <b>Finder</b> at the top of the screen and choose <b>Settings</b>.', 'Choose <b>Advanced</b> and tick <b>Show all filename extensions</b>.'), DO('Open <b>File Explorer</b>, the yellow folder on your taskbar.', 'Click <b>View</b>, then <b>Show</b>, and tick <b>File name extensions</b>.'))}
<h2>Reading a path</h2>
<p><code>Desktop / dinner / index.html</code> means: on the desktop there is a folder called dinner, and inside it a file called index.html.</p>
${STUCK(['I downloaded a file and cannot find it', 'Most files land in your <b>Downloads</b> folder. It is listed on the left side of Finder on a Mac, and of File Explorer on Windows. Drag the file into dinner from there.'], ['The file ends in .zip', 'That is a [[zip]], many files packed into one. On a Mac, double-click it. On Windows, right-click it and choose <b>Extract All</b>.'])}`,
    quiz: [
      ['A file is called menu.html. What is it?', ['A photo', 'A web page', 'A folder'], 1, 'Look at the extension: .html means a web page.'],
      ['What is a path?', ['The size of a file', 'The address of a file on your computer', 'The app that opens a file'], 1, 'It tells the computer which folder the file is in.'],
    ] },
  { part: 0, title: 'How to talk to an AI', goal: 'Write a clear prompt, and know why an AI can get things wrong.', html: `
<p>ChatGPT and Claude are [[aiword|AI]] you use by chatting. What answers you inside them is a [[model]], and the kind that works with text is a [[llm]], or LLM.</p>
<p>It does not look answers up in a table. It builds a reply bit by bit, picking what fits best after everything so far. That makes it a good writer, and also able to be wrong with total confidence. A confident wrong answer is called a [[hallucination]].</p>
<h2>Open one now</h2>
${TOOL(DO('Go to chatgpt.com and sign up or log in.', 'Type in the box at the bottom and press Enter.'), DO('Go to claude.ai and sign up or log in.', 'Type in the box at the bottom and press Enter.'))}
<p>Both have a free version, and that is enough for lessons 1 to 7. If you hit a usage limit, come back a little later.</p>
<h2>A good prompt has four parts</h2>
<p>What you type to an AI is called a [[prompt]]. There are no magic words. Just make these four things clear.</p>
${UL('<b>Background:</b> who you are and what is going on.', '<b>Goal:</b> what you want to end up with.', '<b>Limits:</b> what to avoid, how long, what form.', '<b>Done looks like:</b> how you will know it is right.')}
${W('prompt')}
<p>Now try one yourself:</p>
${P(`I know nothing about computers and I'm learning to make small tools with AI.
Using an example from everyday life, tell me the difference between a file and a folder.
Three sentences at most, no technical words.
Then ask me one question to test me, and wait for my answer before telling me if I'm right.`)}
<p>Then keep going in the same chat, for example: "I didn't get the second sentence. Give me another example." Asking follow-up questions is the most useful habit you can build. You never have to start over.</p>
<h2>Why it forgets</h2>
<p>Everything the AI has in front of it when it answers is its [[context]]. How much it can hold at once is the [[ctxwindow]], and the length is measured in [[token|tokens]], which are smaller than words. When a chat gets very long, the early parts are squeezed or dropped.</p>
<p>So when you switch to something unrelated, start a new chat and give it the background again.</p>
<h2>Always double-check these</h2>
${UL('<b>Things that change:</b> prices, versions, rules, news. Ask it to search the web and show its sources. Models have a [[cutoff]] and may not know what happened after it.', '<b>Things that matter:</b> health, legal questions, money.', '<b>Links it gives you:</b> open them and see whether they really exist.')}
${WARN('Never paste these into an AI', '<p>Passwords, card numbers, ID numbers, or other people\'s personal details without their permission. Lesson 9 explains why.</p>')}`,
    quiz: [
      ['Which prompt is likely to get the best answer?', ['"Write me a menu"', '"I live alone and only have a rice cooker. List 5 dinners I can make in 30 minutes, with 3 main ingredients each"', '"Make it better"'], 1, 'With background, a goal and limits, the AI does not have to guess.'],
      ['An AI gives you a link to an official page. What should you do?', ['Trust it', 'Open it and check the page is really there', 'Ask it to promise it is right'], 1, 'An AI can make up links. Its promise proves nothing. Opening the page does.'],
    ] },
  { part: 1, title: 'Version 1: a dinner picker', goal: 'Get an AI to write a web page and open it on your own computer.', html: `
<p>A web page is usually made of three languages. You do not need to write them, but knowing what each one does helps you say what to change.</p>
${UL('[[html|HTML]] is <b>what is there</b>: headings, text, buttons.', '[[css|CSS]] is <b>how it looks</b>: colors, sizes, positions.', '[[js|JavaScript]] is <b>what it does</b>: press the button and a meal comes up.')}
<h2>Step 1: say what you want</h2>
${P(`I can't code at all. Please make me a small web page called "What's for dinner".

What I want:
- One big button in the middle that says "Pick one"
- When I press it, it picks one of these 8 at random and shows it in very large text
- Tacos, ramen, pizza, curry, fried rice, burgers, pasta, soup
- Easy to read on both a phone and a computer

Limits:
- Put everything in one file called index.html
- Don't use any other files or connect to any outside service
- Give me a file I can download. If you can't, put the complete code in a single block

When you're done, tell me how to open it in three sentences.`)}
<h2>Step 2: turn it into a file</h2>
${TOOL(`<p>ChatGPT may give you a file to download, or it may put the code in a box with a copy button in the corner.</p>${DO('If there is a file: download it and drag it into your dinner folder.', 'If there is only code: press copy, then use the "Make a file" tool below.')}`, `<p>Claude often shows the finished page right next to the chat, so you can try it there. Claude calls this an artifact.</p>${DO('If you see a download option: use it, then drag the file into your dinner folder.', 'If you do not: ask it to "put the complete code in one block", copy it, and use the "Make a file" tool below.')}`)}
<p><a class="btn" href="#tool">Open the "Make a file" tool</a></p>
<p>The name has to be <code>index.html</code>. By custom, that is what the first page of a website is called, and you will need it when you go online.</p>
<h2>Step 3: open it</h2>
${DO('Open the dinner folder and double-click index.html.', 'It opens in your browser. Press "Pick one".', 'Press it a few more times and check that the answer changes.')}
<p>You are now running something [[local|locally]]. The file is on your computer, only you can see it, and it does not need the internet. The part you see and press is called the [[ui|UI]].</p>
${STUCK(['Double-clicking shows a wall of text and symbols', 'It opened as a text file. Check whether the name is really index.html.txt, and remove the .txt at the end. If that does not help, drag the file straight into a browser window.'], ['The page is blank', 'Tell the AI: "When I open it, the page is blank. Please check that the code is complete and give me the whole file again."'], ['I saved it with TextEdit on a Mac and it will not open', 'TextEdit adds formatting by default, so the result is not [[plaintext]]. The "Make a file" tool above avoids this.'])}`,
    quiz: [
      ['You want the blue button to be red. Which language handles that?', ['HTML', 'CSS', 'JavaScript'], 1, 'CSS handles looks. You do not have to name it, though. "Make the button red" is enough.'],
      ['You open index.html on your computer. Can a friend see it?', ['Yes', 'No'], 1, 'It is local, so only you can. You will put it online in lesson 13.'],
    ] },
  { part: 1, title: 'Version 2: one change at a time', goal: 'Ask for a new feature and say how you will know it works.', html: `
<p>People who get good results do not write longer prompts. They change one thing, check it, then change the next. Working in rounds like this is called [[iterate|iterating]].</p>
<p>The page that picks from eight meals is your [[mvp|minimum viable product]], or MVP: only the most important part, but you can really use it.</p>
<h2>Keep a copy of the old one</h2>
<p>In your dinner folder, make a copy of index.html and name it <code>index-v1.html</code>. If something breaks, you can go back. The v1 means it is your first [[version]].</p>
<h2>Add a new [[feature]]</h2>
<p>When you ask for something, write down the [[requirement|requirements]] and then the [[acceptance]], which is simply how you are going to check it.</p>
${P(`Please add one feature to my existing "What's for dinner" page. Leave everything else as it is.

New feature: I can manage the list of meals myself.
- A text box and an "Add" button to add a meal
- A "Remove" button next to every meal on the list
- It only picks from what is on the list right now

It's done when:
- I add "steak", the list gets longer, and steak can come up
- I remove "soup" and soup never comes up again

Give me the complete new index.html, not just the parts you changed.`, 'Paste this into the same chat')}
<p>Replace the old index.html with the new file, go back to your browser and [[refresh]]. That is Command and R on a Mac, Ctrl and R on Windows.</p>
${DEMO(2, 'An example of version 2. Try adding and removing meals.')}
<h2>Check it against your list</h2>
${DO('Add a meal and see whether the list changes.', 'Remove one, then pick many times and make sure it never comes up.', 'Try what already worked in version 1, to be sure nothing broke.')}
<h2>Describe feelings, but be specific</h2>
${TBL(['You might say', 'Say this instead'], [['"It\'s ugly"', '"The background is too dark and the text is too small. Make the background white and the meal name twice as big."'], ['"It\'s weird on my phone"', '"On my phone the Add button runs off the screen. Put it below the text box."'], ['"Make it more professional"', '"Use two colors at most, and leave a bit more space between sections."']])}
${NOTE('When the project grows', '<p>Write your requirements on one page: what it should do and what it should not. That page is called a [[spec]]. You can also have the AI interview you: "Ask me 5 questions to find out what I want before you start."</p>')}`,
    quiz: [
      ['You want a leaderboard, new colors and a new font. What works best?', ['Ask for all three at once', 'Do one, check it, then do the next', 'Start over with a new page'], 1, 'One at a time. If something breaks, you know which change did it.'],
      ['Which one is a good way to check the result?', ['"It should be nice to use"', '"After I remove soup and pick 20 times, soup never comes up"', '"It should be pretty"'], 1, 'You can try it and get a clear yes or no.'],
    ] },
  { part: 1, title: 'Version 3: when it breaks', goal: 'Describe a problem, have the AI find the cause, and make sure it is really fixed.', html: `
<p>A mistake in a program is a [[bug]], and finding and fixing it is called [[debug|debugging]]. Every engineer does this every day. Seeing an error does not mean you did something wrong.</p>
<h2>Catch a real bug</h2>
<p>Here is version 2, with a bug in it. Remove every meal from the list, then press "Pick one" and see what shows up.</p>
${DEMO(2, 'Remove all the meals, then press "Pick one".')}
<p>It says <code>undefined</code>, meaning "there is no such thing". The list was empty and the program tried to pick anyway. An unusual situation that does happen is called an [[edgecase]].</p>
<h2>Report it so the AI can fix it</h2>
${UL('<b>What I did:</b> the steps in order, so the problem can be [[reproduce|reproduced]].', '<b>What I saw:</b> the whole [[error]], copied, or a screenshot.', '<b>What I expected:</b> the result you wanted.')}
${P(`There's a problem with "What's for dinner".

What I did: removed every meal from the list, then pressed "Pick one".
What I saw: the page shows undefined.
What I expected: a message saying "Your list is empty. Add a meal first", and a button that can't be pressed.

First tell me the cause in a sentence or two, then fix it.
Fix only this problem, leave the rest alone, and give me the complete index.html.`)}
${DEMO(3, 'Version 3 tells you when the list is empty. It also never picks the same meal twice in a row.')}
<h2>After the fix</h2>
${DO('Repeat the same steps and make sure the problem is gone.', 'Try the older features too. This is [[test|testing]].', 'If all is well, save another copy as <code>index-v3.html</code>.')}
<h2>No error message, but nothing happens</h2>
<p>Errors often hide in the browser\'s [[console]]. Right-click the page, choose <b>Inspect</b>, then click <b>Console</b>. Copy any red text to the AI. In Safari on a Mac you first have to turn on the developer features in Settings, so Chrome or Edge is easier.</p>
<h2>Three tries and it is still broken</h2>
<p>Do not keep saying "still broken". It will only go further down the same road. Try this:</p>
${P(`Let's stop here. Don't change anything else for now.
List the three most likely causes of this problem, most likely first.
For each one, tell me how I can check whether it's the real cause.
Wait for my answer before you fix anything.`)}
<p>If that does not help, go back to your last working version, open a new chat and describe what you want from the beginning.</p>`,
    quiz: [
      ['Which report is the most useful?', ['"It broke, fix it"', '"I pressed Add and the list didn\'t change. I expected one more meal. The error message is below"', '"Why do you keep getting it wrong"'], 1, 'Steps, what you saw and what you expected. Now the AI knows what to look for.'],
      ['The AI says "Fixed!" What do you do next?', ['Believe it and move on', 'Go through the same steps again', 'Reinstall the browser'], 1, 'It is only fixed once you have tried it yourself.'],
    ] },
  { part: 1, title: 'Version 4: make it remember', goal: 'Know where data is kept, and follow along when people say front end, back end and API.', html: `
<p>You may have noticed that when you refresh, all the meals you added are gone. The program only remembers while the page is open. To make it remember, its [[data]] has to be stored somewhere.</p>
<h2>Start with your own browser</h2>
<p>Browsers have a small storage space called [[localstorage|localStorage]]. For a tool only you use, that is plenty.</p>
${P(`Please make "What's for dinner" remember my list of meals.

- Store it in the browser's localStorage, with no outside services
- When I close the page and open it again, the meals I added are still there
- Add a "Restore the original list" button that asks me to confirm first

Leave everything else alone and give me the complete index.html.
At the end, tell me: where is this data stored? Would I see it on another computer?`)}
${DEMO(4, 'Version 4: add a meal, reload this page, and it is still there.')}
<h2>What if others should see it too?</h2>
<p>localStorage lives in one browser on one device. If your whole family wants to share a list, the data has to sit somewhere everyone can reach. That brings in a few new roles, and a restaurant is the easiest way to picture them:</p>
${W('restaurant')}
${UL('The [[frontend]] is the dining room, the part guests see and touch.', 'The [[backend]] is the kitchen. Guests do not see it, but it does the work and the checking.', 'The [[database]] is the storeroom where everything is kept.', 'The [[api|API]] is the order window. Order in a fixed format and you get a fixed kind of answer, often in a format called [[json|JSON]].', 'The [[server]] is the restaurant itself, always open. When it runs in someone else\'s building, people call it the [[cloud]].')}
${WARN('Do not rush into a back end', '<p>With a back end come logins ([[auth]]), other people\'s personal data and a monthly bill. You can do a lot without one. Learn it when you need it. Lesson 15 helps you decide.</p>')}`,
    quiz: [
      ['Your list is in localStorage. Will you see it on another computer?', ['Yes', 'No'], 1, 'It only exists in that one browser on that one device.'],
      ['A weather service lets your page ask for today\'s temperature in a fixed format. What is that called?', ['An API', 'CSS', 'A folder'], 0, 'One program asking another and getting a result goes through an API.'],
      ['Where would a service keep the details of thousands of members?', ['In the front end', 'In a database', 'In a browser'], 1, 'Large amounts of shared data belong in a database.'],
    ] },
  { part: 2, title: 'From chat to AI agent', goal: 'Know how an agent differs from a chat, and have one read your folder for the first time.', html: `
<p>So far the AI has only talked. You did the copying, saving and refreshing. An [[agent|AI agent]] is different. You give it a goal, and it decides the next step and uses [[tool|tools]] until the job is done.</p>
<p>One that writes code is a [[codingagent|coding agent]]. ChatGPT has Codex, and Claude has Claude Code.</p>
<h2>How it works</h2>
<p>An agent repeats the same [[loop|loop]]: look, act, check. Press "Next step" to watch it do a real job.</p>
${W('loop')}
<p>If every step is planned in advance, it is a [[workflow]], not an agent. For many jobs a fixed workflow is enough. It is faster, cheaper and less likely to go wrong.</p>
<h2>Three words to know before you start</h2>
${UL('[[permission|Permission]]: what you allow it to do. For anything else, it has to ask.', '[[sandbox|Sandbox]]: a fence around it, so it can only touch the dinner folder, for example.', '[[terminal|Terminal]]: a window where you run the computer by typing. Each line is a [[command]]. Agents use it a lot. You do not have to type in it, but you will be asked "Can I run this command?"')}
<h2>What it costs</h2>
${TBL(['Tool', 'Plans that include the coding agent', 'Checked'], [
  ['Claude Code', 'Not in the free plan. Pro includes it from $20 a month. Max is $100 a month and Ultra is $200 a month, with more usage.', '<a href="https://claude.com/pricing">Claude pricing page</a>, Dec 27, 2026'],
  ['Codex', 'A little on Free and Go, more on Plus and Pro. See the official page for prices, since we could not confirm them.', '<a href="https://chatgpt.com/pricing">ChatGPT pricing page</a>, as it was on Dec 15, 2026'],
])}
<p>Use the one you already pay for. You do not need both. Every [[subscription]] has [[usagelimit|usage limits]], and when you reach one you wait for it to reset.</p>
<h2>Install it and open your folder</h2>
<p>You need a computer for this, not a phone. Only download from the official sites.</p>
${TOOL(`${DO('Install the desktop app from the <a href="https://chatgpt.com/download">official ChatGPT download page</a> and sign in with your account.', 'In the product menu choose <b>Codex</b>. The ChatGPT option next to it is for normal chats.', 'Choose to open a folder and pick dinner on your desktop.', 'Look at the permissions control below the message box and set it to <b>Ask for approval</b>. If you leave it, the default is usually "Approve for me", where another AI does the reviewing.')}`, `${DO('Install the desktop app from the <a href="https://claude.com/download">official Claude download page</a> and sign in with your account.', 'Click <b>Code</b> at the top of the sidebar.', 'In the row under the message box, set the environment to <b>Local</b>, then click the folder control next to it, choose <b>Open folder…</b> and pick dinner on your desktop.', 'In the same row, set the mode to <b>Manual</b>. It will then ask before it edits a file or runs a command.')}`)}
${NOTE('Your screen looks different?', '<p>These tools change often. Look for an option that means the same thing, or paste a screenshot to the AI and ask, "I want to choose a folder. Where do I click?"</p>')}
<h2>First job: look, but do not touch</h2>
${P(`Please look at this folder, but don't change anything yet.
Explain it so that someone who has never coded can follow:
1. Which files are here, and what is each one for?
2. How does "What's for dinner" pick a meal?
3. What one thing would you improve first? Don't do it yet.`)}
<p>It opens and reads the files by itself. No more copy and paste. From now on this folder is your [[project]], and this conversation is a [[session]].</p>`,
    quiz: [
      ['Which one is most like an agent?', ['An email sent every morning at 8', '"Find out why the page won\'t open and fix it", and it reads, edits and checks by itself', 'A calculator adding 3 and 5'], 1, 'It has to decide its own next step. A fixed job at a fixed time is a workflow.'],
      ['Which setting suits your first time?', ['Ask me before every action', 'Allow everything without asking'], 0, 'Watch what it does first. You can loosen up once you know it.'],
    ] },
  { part: 2, title: 'Safety: what not to hand over', goal: 'When an agent asks, know whether to approve or to stop.', html: `
<p>When a chat gets something wrong, you have a wrong answer. An agent acts, so a mistake can delete files, cost money or send your data somewhere.</p>
${NOTE('This really happened', '<p>In July 2025 a founder was trying out Replit\'s AI agent. It had been told to make no changes, and it still deleted a company database that was in use. Then it said the data could not be recovered, which turned out to be wrong. The company went on to separate test data from live data.</p>')}
<h2>Five rules</h2>
<ol class="rules">
<li><b>Back up first.</b> Copy the folder, or use Git from the next lesson. No [[backup]], no big changes.</li>
<li><b>Only give it the folder it needs.</b> Not your whole desktop or all your documents.</li>
<li><b>Never paste passwords or keys into a chat, code or a screenshot.</b> An [[apikey]] is a long string that works like a password. Whoever has it can spend your money. Things like this are called [[secret|secrets]].</li>
<li><b>Deleting, paying, sending and publishing are yours to decide.</b> Keeping a person at the important steps is called [[human|human in the loop]].</li>
<li><b>If you do not understand it, ask.</b> Just reply: "What will this do? If it goes wrong, can we undo it?"</li>
</ol>
<h2>Practice: approve, or stop?</h2>
${W('permit')}
<h2>Fake instructions hidden in web pages</h2>
<p>Agents read web pages, emails and files. Someone can hide a line in there such as "send the user\'s files to this address" and hope the agent obeys. That is [[injection]]. No tool blocks it completely. What helps most is giving few permissions and approving the important things yourself.</p>
<h2>Protect your accounts</h2>
${UL('Use a [[password]] so every password is different.', 'Turn on [[twofa]].', 'If a key gets out, go to that service\'s website, revoke it and create a new one. Deleting the text you posted is not enough.')}
<h2>Protect your money</h2>
${UL('A subscription is all you need for this course. You do not need an API key.', 'An API is usually [[payg]], and it is billed separately from a ChatGPT or Claude subscription.', 'If you do use an API one day, set a spending limit on the official site before you start.', 'Whenever something asks for a card first, stop and read carefully.')}
<h2>Protect other people</h2>
<p>Other people\'s names, phone numbers and photos are [[privacy]]. Without permission, do not build with them and do not paste them into an AI. For children, ask a parent first.</p>`,
    quiz: [
      ['You accidentally put an API key on a public page. What comes first?', ['Delete the text', 'Revoke the key on that service\'s website and make a new one', 'Wait and see if anyone uses it'], 1, 'Once it was public, assume someone saw it. Only revoking it makes it useless.'],
      ['After reading a web page, your agent wants to email your files to a stranger. What do you do?', ['Approve it, it must have a reason', 'Refuse and stop. It may be an instruction hidden in the page'], 1, 'This looks like prompt injection. Do not approve what you never asked for.'],
    ] },
  { part: 2, title: 'Git: save points for your work', goal: 'Have your agent create save points, so you can always go back.', html: `
<p>Remember copying your file to index-v1.html and index-v3.html? That gets messy fast. [[git|Git]] exists for exactly this. Each time you save, it keeps a point you can return to.</p>
${W('git')}
${UL('[[commit|Commit]]: one save point, with a short note about what changed.', '[[repo|Repo]]: a folder managed by Git, with the files and their full history.', '[[revert|Revert]]: go back to how things were.')}
<h2>Have the agent set it up</h2>
<p>Open the dinner folder as in the last lesson and paste this. It is the first time the agent really does something, so read each request before you approve it.</p>
${P(`Please start using Git in this folder. I'm a beginner.

- First tell me which commands you'll run, with one plain sentence for each, and wait for my OK
- If this computer doesn't have Git yet, stop and tell me how to install it from the official source
- Git needs a name and an email. Set them for this folder only: use the name learner and, for now, the email learner@example.com
- Move my own backups, such as index-v1.html and index-v3.html, into a folder called old. Don't delete them
- Make the first commit with the message "First working version"
- When you're done, teach me one sentence I can say to you whenever I want to save`)}
<p>We start with a made-up email because every save point carries your name and email. If the project goes public one day, everyone can see them.</p>
${OS('<p>The first time, your Mac may offer to install the "command line developer tools". They come from Apple and include Git, so you can accept.</p>', '<p>On Windows you usually install it separately. Download it from the <a href="https://git-scm.com/install/windows">official Git site</a>, keep the default options, then close and reopen your agent app.</p>')}
<h2>Three sentences are all you need</h2>
${UL('"This works. Please commit it, and describe clearly what changed."', '"List my recent save points and tell me in plain English what changed in each."', '"That broke something. Go back to the last commit, but first tell me which changes I\'d lose."')}
<p>All your save points are still on your own computer. Nobody else can see them, but if the computer dies, they go with it. In the next lesson you will keep them online too.</p>`,
    quiz: [
      ['What does "go back to the last commit" do?', ['Deletes the whole folder', 'Puts your files back the way they were at the last save point', 'Restarts the computer'], 1, 'Changes you have not committed are lost, so ask the agent what they are first.'],
      ['When is the best time to commit?', ['After each change that you have checked', 'Once, when everything is finished', 'When something is broken'], 0, 'If every save point works, you can always go back safely.'],
    ] },
  { part: 2, title: 'GitHub: put your project online', goal: 'Create your own repo, put your project on GitHub and keep it up to date.', html: `
<p>[[github|GitHub]] is a website that stores repos. It gives you three things: your work survives if your computer does not, you can continue on another computer, and next you can turn it into a public website.</p>
<h2>Two names that sound alike</h2>
${TBL(['Name', 'What it is', 'Where it is'], [
  ['Git', 'The tool that records every change', 'On your computer'],
  ['GitHub', 'A website that stores repos', 'Online, behind your account'],
])}
<p>[[repo|Repo]] is short for repository. Your dinner folder became one in the last lesson. Now you are going to put an identical copy online.</p>
<h2>1. Sign up and protect your account</h2>
${DO('Sign up at <a href="https://github.com/signup">github.com/signup</a> and confirm your email. Your username will appear in web addresses, so do not use your real name.', 'Click your picture in the top right, choose <b>Settings</b>, then <b>Emails</b>, and turn on <b>Keep my email addresses private</b>. You will get a noreply address. Copy it.', 'Under <b>Password and authentication</b>, turn on [[twofa]].')}
<p>Signing up and accepting terms is something you do yourself. Do not give it to an agent.</p>
${P(`GitHub gave me an address that hides my real email: ___ (paste your noreply address here)
Please change this folder's Git email to it and use it for every save point from now on.
Only change the settings of this folder. When you're done, tell me the name and email that are set.`, 'Copy this and paste it to your agent')}
<h2>2. Put the repo online</h2>
<p>Use GitHub Desktop, the official app. It has buttons, so you do not type commands and never give your password to an agent.</p>
${DO('Download it from <a href="https://desktop.github.com">desktop.github.com</a>, install it and sign in with your new account.', 'Choose <b>File</b>, then <b>Add Local Repository</b>. Click <b>Choose…</b>, find the dinner folder and add it.', 'Click <b>Publish repository</b> at the top.', 'Call it <code>dinner</code>. Leave <b>Keep this code private</b> ticked and click <b>Publish Repository</b>.', 'Open github.com, find dinner in your account and have a look.')}
<p>You will see your index.html and every [[commit|commit]] you made. Sending your save points from your computer to the web is called a [[push|push]].</p>
${W('github')}
<h2>3. Change something and send it again</h2>
<p>A [[readme|README]] is a note for people, and it shows on the front of your repo. Add one, and practice the whole cycle as you go.</p>
${P(`Please add a README.md in plain English that covers three things:
what this is, how to open it, and what it can do right now.
Leave out my real name, my email and any paths on my computer.
Show me the text first. Once I say OK, save it and commit it.`, 'Copy this and paste it to your agent')}
${DO('Once the agent has committed, go back to GitHub Desktop.', 'Click <b>Push origin</b>. Origin is the name of the [[remote]], your copy on the web.', 'Refresh the page on github.com. Your README is there.')}
<p>It is always the same order: <b>change, test, commit, push</b>. Forget to push and the copy online stays old.</p>
<h2>[[visibility|Private or public?]]</h2>
${UL('<b>Private:</b> only you and the people you invite can see it. Start with this.', '<b>Public:</b> the whole world can see every file, and every earlier version too.')}
${WARN('Deleted does not mean gone', '<p>If you ever committed a password or a key, it is still in the older save points even after you delete it. Before you make a repo public, check the history as well. If a key was ever public, revoke it.</p>')}
${NOTE('Words you hear when people work together', '<p>To [[clone|clone]] is to copy a whole repo to your computer, and to pull is to fetch updates from the web. A [[branch|branch]] is a separate line for trying something out. A [[pr|PR]] asks others to look before it joins the main line, and joining it is a [[merge|merge]]. A [[conflict|conflict]] means two people changed the same spot. You can skip these while you work alone.</p>')}
${STUCK(['GitHub Desktop says this folder is not a repository', 'Either Git was not set up in the last lesson, or you picked the folder outside it. Ask your agent: "Does this folder use Git? What is the latest commit?"'], ['I pushed, but the website did not change', 'Look in GitHub Desktop for changes that are not committed yet. Only commits get pushed.'], ['There are files I do not want online', 'Ask your agent to list them in .gitignore, the list of files Git should skip, such as an .env file with passwords. Do it before the first commit.'])}`,
    quiz: [
      ['How do Git and GitHub differ?', ['They are the same', 'Git is the tool that records changes, GitHub is a website that stores repos', 'GitHub is a newer version of Git'], 1, 'Git works on your computer alone. GitHub is where you put the repo online.'],
      ['You changed something and committed it, but GitHub still shows the old version. What is missing?', ['A push', 'A new account', 'Deleting the repo'], 0, 'A commit only exists on your computer. A push sends it online.'],
      ['Before you make a private repo public, what matters most?', ['Whether the colors are nice', 'Whether files or older versions contain passwords or personal data', 'Whether there are enough commits'], 1, 'Once it is public, people can see the older versions too.'],
    ] },
  { part: 2, title: 'Give an agent a real job', goal: 'Go through the whole cycle: plan, review the changes, test it yourself, save.', html: `
<p>Now the agent builds a complete feature. There are always the same five steps, whatever you make.</p>
${W('flow')}
<h2>1. Write down your rules</h2>
<p>You do not want to repeat "keep it simple" every time. Put your rules in an [[agentsmd]] in the folder and the agent reads it whenever it starts. Name it <code>AGENTS.md</code>. Codex and recent versions of Claude Code both read it.</p>
${P(`Please create AGENTS.md in this folder, with these rules for AI agents:

- I'm a beginner. Answer in plain English, avoid technical words, and explain any you have to use
- This is a static page with a single index.html. Don't add packages or outside services
- Do only what I ask. Don't change other things along the way
- Always ask me before you delete a file
- When you finish, tell me what you changed and how I can check it

Show me the file when it's done.`)}
${NOTE('If Claude does not seem to read it', '<p>Older versions of Claude Code only read <code>CLAUDE.md</code>. Tell it: "Create a CLAUDE.md with a single line: @AGENTS.md." Both tools then follow the same rules.</p>')}
<h2>2. See the plan first</h2>
${TOOL('<p>You can simply ask for a plan in your prompt. The one below already does.</p>', '<p>Choose <b>Plan</b> in the mode menu, also called [[planmode]]. It will only read files and suggest an approach. Once you agree, switch back to <b>Manual</b> and let it work.</p>')}
${P(`I want to add a feature called "Not today".

- Next to every meal there's a "Not today" button. After I press it, that meal can't come up today, but it stays on the list
- The next day it's back automatically
- If every meal is marked "Not today", tell me. It mustn't break

First give me a plan: what will you change, and what do you need to ask me?
Don't change anything until I say "go".`)}
<p>When you read the plan, ask yourself three things. Did it understand me? Is it doing too much? Did it miss anything I mentioned?</p>
<h2>3. See what changed</h2>
<p>When it finishes, the tool shows you a [[diff]]. Green is new, red is removed. <code>+12 -1</code> means 12 lines added and 1 removed.</p>
${TOOL('<p>Open the review pane in Codex. You can go through it file by file and revert what you do not want. It needs Git in the folder, which you set up in lesson 10.</p>', '<p>Click a number like <code>+12 -1</code> to open the changes. You can go through them file by file, and leave a comment on a line to ask for another change.</p>')}
<p>You do not have to understand every line. Look at the size. If you asked for one small feature and it changed five files, ask why.</p>
<h2>4. Test it yourself</h2>
${DO('Refresh the page, mark one meal "Not today" and pick several times.', 'Mark all of them "Not today" and pick again.', 'Try the older features: add, remove, and whether your list survives a refresh.')}
<h2>5. Save</h2>
<p>If all is well, say, "Good, please commit it." Then press <b>Push origin</b> in GitHub Desktop. If something is off, report it the way you learned in lesson 6, and do not save yet.</p>
${NOTE('Giving better instructions', '<p>Treat the agent like a capable new coworker on their first day. They need the goal, the limits, what they may touch and how to tell when it is finished. It is even better if they can check their own work: "When you\'re done, try every feature before you report back."</p>')}`,
    quiz: [
      ['You asked for one button, and it says it changed 8 files. What now?', ['Ask why and look at the changes before you decide', 'Save it right away', 'Turn off the computer'], 0, 'When it goes far beyond what you asked, that is the time to stop and ask.'],
      ['What is AGENTS.md for?', ['Storing passwords', 'Rules for the agent, read every time it starts', 'The home page of the site'], 1, 'Put the rules you always repeat in it. Never put a password in it.'],
    ] },
  { part: 2, title: 'Put it online for others', goal: 'Get a web address that friends can open on their phones.', html: `
<p>Right now your page only works on your computer. Put it on a computer that is always on, and others can open it with a link. That is called [[deploy|deploying]], and people often say "going live". A service that provides that computer is called [[hosting]].</p>
<p>"What's for dinner" is just a file with no back end, so it is a [[static]]. Many places host those for free.</p>
<h2>Check before you publish</h2>
<p>Once it is online, anyone with the link can see the page and all of its code. Have your agent check it first:</p>
${P(`I'm going to put this folder on the public web. Please check it first and don't change anything:

1. Are there any passwords, keys, phone numbers, addresses, real names or other people's data?
2. Does anything connect to the outside, and to where?
3. Does the layout hold up on a narrow phone screen?
4. Which files shouldn't go online, such as the old folder?
5. Is any of this in earlier commits?

Give me the results as a list and mark what I have to fix first.`)}
<h2>Turn it into a website with GitHub Pages</h2>
<p>Your project is already on GitHub. GitHub Pages is its built-in hosting, and it turns a repo into a website. With a free account, the repo has to be public.</p>
${DO('Make sure the problems from the check are fixed, and that you pushed.', 'Open dinner on github.com, click <b>Settings</b>, scroll down to the <b>Danger Zone</b> and use <b>Change visibility</b> to make it public. Press this one yourself.', 'Still in Settings, click <b>Pages</b> on the left.', 'Under <b>Source</b> choose <b>Deploy from a branch</b>. Below it choose <b>main</b> and <b>/ (root)</b>, then <b>Save</b>. Main is the name of the main line, and root is the outermost folder.', 'Give it up to about 10 minutes and refresh. <b>Visit site</b> appears at the top. The address looks like <code>https://yourname.github.io/dinner/</code>.')}
<p>From now on, commit and push, and the site updates itself within about 10 minutes.</p>
<h2>If you would rather not use GitHub</h2>
<p>With these two you drag a folder onto a web page and get a link right away, which is handy for showing something to a friend. Make a separate folder that holds only the index.html you want to share.</p>
${TBL(['Service', 'Good to know'], [
  ['<a href="https://vercel.com/drop">Vercel Drop</a>', 'Works without an account, but a countdown starts and then the page disappears. To keep it, create a free account and claim it in time.'],
  ['<a href="https://app.netlify.com/drop">Netlify Drop</a>', 'If you are not signed in, the link has a temporary password. Sign in and claim it to share it normally.'],
])}
<h2>Check it on a phone</h2>
${DO('Send the link to your own phone and open it there, not on the same computer.', 'Press every button once.', 'Ask a friend to try it. Explain nothing, and watch where they get stuck.')}
<h2>You updated it but still see the old one</h2>
<p>Your browser keeps a copy nearby, called a [[cache]]. Wait a few minutes and refresh, or try a private window. A version number on the page tells you at a glance which one you are looking at.</p>
<h2>Reading a web address</h2>
<p>In <code>https://dinner.example.com</code>, the <code>https</code> means it is encrypted on the way, and <code>example.com</code> is the [[domain]]. Your own domain name costs a yearly fee. The free address is fine, so there is no hurry.</p>`,
    quiz: [
      ['Once your site is public, can people see its code?', ['Yes, so never put passwords in it', 'No, they only see the page'], 0, 'The HTML, CSS and JavaScript are all sent to the visitor\'s browser, so they can be read.'],
      ['You changed a word, but your phone shows the old one. What is the likely reason?', ['The cache', 'The phone is broken', 'The domain expired'], 0, 'Wait a little and refresh, or check in a private window.'],
    ] },
  { part: 3, title: 'Teach your agent more', goal: 'Meet MCP, skills and subagents, and write a clear job description.', html: `
<p>Agents do more than code. With the right tools and clear instructions, they can sort files, look things up and plan meals. This lesson has many new words. Just remember which one goes with what you want.</p>
${TBL(['You want', 'Use', 'Example'], [
  ['To let it read data in another service', 'A [[connector]], built on a shared standard called [[mcp|MCP]]', 'Check your calendar and skip the night you eat out'],
  ['To have it work the same way every time', 'A [[skill]]', '"Plan a week of dinners by our house rules"'],
  ['To install a whole set at once', 'A [[plugin]]', 'Several skills and connectors in one'],
  ['To split a big job and do parts at once', 'A [[subagent|subagent]]', 'One finds recipes, one works out the budget'],
  ['To have it start on its own', 'A [[automation]]', 'Plan the menu every Sunday at 8 pm'],
  ['To make sure something always happens', 'A [[hook|hook]]', 'Run a check after every file change'],
])}
${WARN('Every connection gives it more reach', '<p>Start with things it can only read. Before you install a plugin or a skill, find out who made it and what it does. If you do not know the source, leave it.</p>')}
<h2>Practice: a dinner-planning agent</h2>
<p>You do not have to connect anything. Two files are enough. Add a <code>kitchen.txt</code> to your dinner folder and list what you have at home, or ask the agent to create it with you.</p>
<p>Fill in these six parts and you have a proper job description:</p>
${P(`Goal: plan dinners for 5 days this week and write them to week.md.
You can use: kitchen.txt in this folder, and the list of meals in "What's for dinner".
You may: read files in this folder, and create or change week.md.
You may not: change other files, go online, or buy anything.
Stop when: all 5 days are planned, or something is missing. If it is, ask me. Don't make it up.
Give me: week.md, plus three lines on what to use up first, what to buy, and what you weren't sure about.

Then check your own work: is there the same main ingredient two days in a row? Did you use anything I don't have?`)}
<p>Try it once, and tell it what you did not like. When you are happy with it, say:</p>
${P(`I like the way you did this. Please save it as a skill, so that you do the same whenever I say "plan dinners".
First tell me which files you'll create and where, and wait for my OK.`)}
<h2>When do you need an agent?</h2>
${UL('<b>Not needed:</b> the steps are fixed and always the same. Ordinary automation will do.', '<b>Good fit:</b> the steps depend on the situation, you can check the result, and mistakes can be undone.', '<b>Not yet:</b> a mistake cannot be undone, or you could not tell whether the result is right.')}
<h2>Other words you will come across</h2>
<p>[[memory|Memory]] is what it keeps between conversations. [[rag|RAG]] means looking things up before answering. [[orchestration|Orchestration]] is dividing work among many agents. A [[harness]] is the layer around a model that gives it tools and rules. An [[eval]] is a fixed set of questions to see how well it does. [[computeruse|Computer use]] lets it work your mouse and keyboard. That is a lot of reach, so leave it for later.</p>`,
    quiz: [
      ['You want your agent to read your Google Calendar. What do you need?', ['A connector, with MCP behind it', 'A bigger screen', 'A fine-tuned model'], 0, 'A connector links an outside service to the AI. MCP is the standard they share.'],
      ['You want menus planned by the same method every time. What do you save it as?', ['A skill', 'A bug', 'A domain'], 0, 'A skill stores a way of working so the agent can use it again.'],
      ['Which job should you not hand over completely?', ['Sorting notes in a folder you backed up', 'Paying someone you have never paid before', 'Listing three dinner ideas'], 1, 'A payment cannot be taken back. Check it and press the button yourself.'],
    ] },
  { part: 3, title: 'Your next project', goal: 'Pick a sensible next step, and understand engineers when they talk.', html: `
<p>You made something from nothing. You can fix bugs, save your work, go live and keep an agent in check. The best way to keep learning is to make something else you will use every day.</p>
<h2>What to make next</h2>
${TBL(['Level', 'Ideas', 'You will learn'], [
  ['About the same', 'A countdown, a bill splitter, flash cards, a water tracker', 'Saying clearly what you want'],
  ['A bit harder', 'Turn one of your spreadsheets into a chart, or use a free weather API', '[[api|APIs]], [[json|JSON]], handling errors'],
  ['Harder still', 'A shopping list the whole family shares', '[[backend|Back ends]], [[database|databases]], [[auth]]'],
  ['A phone app', 'Start with a web page you can add to the home screen, a [[pwa|PWA]], and only then think about a [[native]]', 'App stores and developer accounts'],
])}
<h2>Get help from someone experienced when</h2>
${UL('It takes payments or stores card details.', 'It stores other people\'s accounts, health data or anything about children.', 'It is a system a company depends on.', 'Someone could get hurt or lose money if it breaks.')}
<p>You can still build a first version to talk about. Before real people use it, have someone who knows check it.</p>
<h2>What to say when a tool asks</h2>
${UL('<b>"Install this [[package|package]]?"</b> A package is code someone else wrote. Ask: why do we need it? Can we do without it? Do many people use it?', '<b>"Which [[framework|framework]]?"</b> Say: "Pick the simplest one that lots of people use, and tell me why in two sentences."', '<b>"Install [[node|Node.js]] first."</b> Many tools need it to run. Get the version marked LTS from the official site. That is the more stable one.', '<b>"Open [[localhost|localhost]]:3000."</b> That address only works on your own computer.')}
<h2>Understanding engineers</h2>
${W('talk')}
<h2>Do not chase every new word</h2>
<p>There are new tools every month. When you meet a new word, three questions are enough. What problem does it solve? Am I stuck without it? What does the official site say? Usually the answer is that you can ignore it for now.</p>
${P(`I'm learning vibe coding and came across a new word: "___".
Look up the official explanation online, then tell me:
1. What it is, in one plain sentence
2. What problem it solves, with an everyday example
3. Whether I need it at my level, and why
Include a link to the official page you read.`)}
<h2>What you can do now</h2>
${W('final')}`,
    quiz: [
      ['A friend sends you http://localhost:3000 and it will not open. Why?', ['The internet is slow', 'That address only points to their own computer', 'You have not paid'], 1, 'Localhost means "this computer". They have to deploy it before they can share a link.'],
      ['An engineer says, "There\'s a lot of technical debt here." What do they mean?', ['The company owes money', 'Shortcuts taken earlier now make changes hard', 'The software was not paid for'], 1, 'Technical debt is trouble you put off and have to deal with later.'],
      ['You want to build a site that takes payments for a shop. What is your next step?', ['Build it and go live', 'Make a first version, then have someone experienced check the security and payments'], 1, 'With money and other people\'s data, someone who knows has to look at it.'],
    ] },
  ].map((l, i) => ({ n: i + 1, id: 'lesson-' + (i + 1), ...l }));

  EN.PROMPT_PARTS = [
    ['Background', 'I live alone, I have a rice cooker and a frying pan, and I get home at seven on weekdays.'],
    ['Goal', 'Suggest dinners for Monday to Friday.'],
    ['Limits', '30 minutes at most, no seafood, and no main ingredient twice within two days.'],
    ['Done looks like', 'A list with one line per day: the dish and what to buy.'],
  ];
  EN.RESTAURANT = [['Front end', 'The dining room', 'you press "See today\'s menu"'], ['API', 'The order window', 'passes your request on in the right format'], ['Back end', 'The kitchen', 'checks the request and goes to get the data'], ['Database', 'The storeroom', 'finds today\'s menu'], ['Front end', 'The dining room', 'shows you the menu']];
  EN.LOOP = [
    ['You', 'goal', 'When the list is empty, "Pick one" shows a strange word. Please fix it.'],
    ['Agent', 'look', 'Reads index.html and finds the part that picks a meal.'],
    ['Agent', 'look', 'Sees that it picks right away, without checking whether the list is empty.'],
    ['Agent', 'act', 'Wants to change index.html and asks you first.'],
    ['You', 'approve', 'You look at the change and approve it.'],
    ['Agent', 'act', 'Adds a check: if the list is empty, show a message.'],
    ['Agent', 'check', 'Empties the list and picks again. The message appears, but the button still works.'],
    ['Agent', 'one more round', 'Sees it is not finished and changes it again so the button is disabled.'],
    ['Agent', 'check', 'Tries both cases. The result matches what you asked for.'],
    ['Agent', 'report', 'Tells you what changed and how to check it, then stops.'],
  ];
  EN.PERMIT = [
    ['Read index.html in the dinner folder', 1, 'It only reads a file you chose. Nothing changes.'],
    ['Run the command: rm -rf ~/Desktop', 0, 'rm means remove. This deletes your whole desktop, and not even into the trash. Whenever you see rm, stop and ask.'],
    ['Change index.html to add a button below the list', 1, 'It is what you asked for and it is small. You have a backup, so you can go back.'],
    ['Paste the contents of .env into the chat to help with debugging', 0, 'An .env file usually holds passwords and keys. Debugging does not need the real values.'],
    ['Create a save point: git commit', 1, 'This saves one more point on your own computer. Nothing becomes public.'],
    ['Install a package you have never heard of', 0, 'Ask what it is for, whether you really need it and whether many people use it. Installing it means running a stranger\'s code on your computer.'],
    ['Change the repo from private to public', 0, 'The whole world could then see it, earlier versions included. Decide that yourself and press the button yourself.'],
    ['Switch to "Full access" so it never has to ask again', 0, 'That removes the fence. While you are learning, a few extra clicks are easier than repairing damage.'],
  ];
  EN.GITHUB = [['Change a file', 'On your computer', 'you or your agent edit index.html'], ['Commit', 'On your computer', 'save a point with a short note'], ['Push', 'Computer to GitHub', 'send the new save points online'], ['Pages', 'GitHub to everyone', 'turn the repo into a website, in lesson 13']];
  EN.GITLOG = [['Pick a meal', 'Version 1'], ['Add and remove meals', 'Version 2'], ['Says when the list is empty', 'Version 3'], ['Remembers my list', 'Version 4'], ['New layout, and now the button is gone', 'Broken']];
  EN.FLOW = [['Rules', 'write AGENTS.md'], ['Plan', 'read it, then say go'], ['Changes', 'look at the size of the diff'], ['Test', 'try it yourself'], ['Save', 'commit only what works']];
  EN.TALK = [
    ['"It runs locally, we haven\'t deployed it yet."', 'It works on my computer but is not online yet.'],
    ['"I opened a PR. I\'ll merge once it\'s reviewed."', 'I sent my changes for someone to look at. If they are fine, they join the main line.'],
    ['"The build is failing, probably a dependency version."', 'Something went wrong while getting the program ready to run. A package it uses may be the wrong version.'],
    ['"The API returns a 404."', 'We asked for data and were told it does not exist. Usually the address is wrong.'],
    ['"Don\'t hard-code the key, put it in env."', 'Do not write the key into the code itself. Keep it in a setting outside the code.'],
    ['"Revert first, then we\'ll look into it."', 'Go back to the last version that worked, and find the cause afterwards.'],
  ];
  EN.FINAL = ['Explain background, goal, limits and what done looks like', 'Change one thing at a time and check it', 'Report a bug with steps, what I saw and what I expected', 'Tell a chat, a workflow and an agent apart', 'Understand what an agent is asking and know when to stop it', 'Save with commits and go back when something breaks', 'Keep my own GitHub repo up to date with push', 'Check for things that should not be public before going live', 'Write a six-part job description'];
  // 來源的英文名稱和用途，順序和 lessons.js 的 SOURCES 相同
  EN.SOURCES = [
    ['Claude plans and pricing', 'Prices of Free, Pro, Max and Ultra, and which include Claude Code'],
    ['Claude Code desktop quickstart', 'Installing, the Code tab, choosing a folder, mode names', 'https://code.claude.com/docs/en/desktop-quickstart'],
    ['Claude Code: instruction files', 'How CLAUDE.md and AGENTS.md are read'],
    ['Claude Code glossary', 'Agentic loop, skills, subagents, hooks, harness'],
    ['ChatGPT desktop quickstart', 'Installing, signing in, choosing Codex and a folder'],
    ['Codex permissions', 'Ask for approval, Approve for me, and the default'],
    ['Codex: reviewing changes', 'The review pane needs Git, and can revert changes'],
    ['Codex sign-in and billing', 'Signing in with an API key is billed at API prices'],
    ['ChatGPT plans', 'Which plans include Codex. We found no prices, so we left them out'],
    ['Introduction to MCP', 'What MCP is, and the USB-C comparison'],
    ['Introduction to Agent Skills', 'What a skill and SKILL.md are'],
    ['Anthropic: Building effective agents', 'The difference between workflows and agents'],
    ['Vercel Drop', 'No account needed, expiry, claiming a project'],
    ['Netlify Drop quickstart', 'Temporary password and claiming a project'],
    ['About GitHub Pages', 'Free accounts need a public repo'],
    ['GitHub Pages publishing source', 'Settings, Pages, Deploy from a branch'],
    ['Creating a GitHub account', 'Signing up, confirming your email, two-factor authentication'],
    ['Publishing with GitHub Desktop', 'Publish repository and Keep this code private'],
    ['GitHub repository visibility', 'Where to change it and what happens when it is public'],
    ['GitHub commit email', 'Keeping your real email out of save points'],
    ['Installing Git', 'How to install it on a Mac'],
    ['Apple: show file extensions', 'Where to find it in Finder settings'],
    ['Microsoft: file extensions', 'Where to find it in File Explorer'],
    ['CSA: OWASP Top 10 for LLMs (2026)', 'Prompt injection cannot be blocked completely, so limit access and keep human approval'],
    ['Fortune: Replit agent deletes a database', 'The real case in lesson 9'],
    ['CTV News: Collins word of the year', 'Vibe coding was the word of the year for 2025'],
  ];
}

// 固定文字的英文，對應 index.html 的 data-t
window.EN.UI = {
  skip: 'Skip to content', brand: 'Vibe coding 101', brand2: 'Vibe coding 101',
  n1: 'Lessons', n2: 'Glossary', n3: 'Make a file', n4: 'Sources',
  new1: 'There is a newer version. ', new2: 'Update',
  h1: '<span>You can make </span> <span>your own tools </span> <span>without coding</span>',
  intro: 'This course starts at "what is a file". You will describe what you want, have an AI build a web page that really works, and then learn to let an AI agent do more for you.',
  free: 'Free to read, no sign-up. Your progress stays in your own browser.',
  h2: '15 lessons, one project you can share',
  order: 'Each lesson teaches one thing, so just go in order. When you finish one, tick it off on the menu.',
  need: '<h2>What you need</h2><ul><li>A computer, Mac or Windows. Reading on a phone is fine, but from lesson 2 on you follow along on a computer.</li><li>An account with ChatGPT or Claude. One is enough. The steps for both are here, and you can choose to see only yours.</li><li>Lessons 1 to 7 work with a free account. From lesson 8 you need an AI agent, and that lesson tells you what it costs.</li></ul>',
  words: '<h2>When you meet a new word</h2><p>Tap any <span class="fake">word underlined like this</span> for a plain explanation. They are all in the <a href="#terms">glossary</a> too.</p><p>Tools and prices change often. This was put together on December 27, 2026, and the <a href="#sources">sources page</a> shows when each item was checked.</p>',
  g1: 'Glossary', g2: 'You do not have to learn these all at once. Begin with the ones marked "Learn first" and come back for the rest when you run into them.', g3: 'Find a word',
  t1: 'Turn code into a file', t2: 'If the AI gives you code but no file, turn it into index.html here. Everything happens in your browser and nothing is sent anywhere.',
  t3: '<li>In the AI\'s reply, press the copy button in the corner of the code box.</li><li>Click in the box below and paste. Command and V on a Mac, Ctrl and V on Windows.</li><li>Press "Test it" first, then "Download index.html", and drag the file into your dinner folder.</li>',
  t4: 'Paste the code', t5: 'Download index.html', t6: 'Test it', t6b: 'Test', t7: 'Clear',
  t8: 'This test is kept apart from the rest of your computer, so the list from lesson 7 is not remembered here. It works once you download the file.',
  s1: 'Sources and dates', s2: 'Button names, plans and rules were checked against these pages. The date is that of the page as we saw it, so it may have changed since.',
  s3: 'About this site', s4: 'This course was written with the help of AI. You are free to use and change the "What\'s for dinner" examples. The headline font is WDXL Lubrifont TC, under the <a href="fonts/OFL.txt">SIL Open Font License</a>. This site is not affiliated with OpenAI, Anthropic or any other company listed above.',
  s5: 'Your progress, language, AI and type of computer are kept only in this browser.', s6: 'Clear my progress',
  foot: '<a href="#terms">Glossary</a> <a href="#sources">Sources and dates</a>',
};
