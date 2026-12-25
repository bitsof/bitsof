// Content for /solutions and each /solutions/<slug> page.
// `slug` is also the form's source_section, so it must match a key in LEAD_SECTIONS (src/lib/lead.ts).
export type Solution = {
	slug: string;
	name: string;
	jump: string; // one line, used on the hub cards
	title: string;
	description: string;
	heading: string;
	lead: string[];
	story: { heading: string; copy: string[] }[];
	getTitle: string;
	get: string[];
	// Illustrative rows, always labeled "Example".
	example: { title: string; rows: { when: string; text: string }[] };
	steps: { title: string; text: string }[];
	form: { title: string; text: string; button: string };
	faqs: { q: string; a: string }[];
	graphicAlt: string;
	note?: string;
};

const backOffice: Solution[] = [
	{
		slug: 'inventory-management',
		name: 'Inventory Management',
		jump: "Know what's on the shelf",
		title: 'Inventory Management Systems for Small Business | Bitsof',
		description:
			'Inventory management that counts as you sell, texts you before you run out and builds the reorder list. Connected to the register you already use.',
		heading: 'Inventory management that warns you before you run out',
		lead: [
			"You usually find out you're out of something the worst way possible. A customer asks for it.",
			'What if your phone told you first?',
		],
		story: [
			{
				heading: 'The Sunday count is wrong by Tuesday',
				copy: [
					'So you count. On a Sunday. With a clipboard, or a spreadsheet, or the back of an invoice.',
					'And for about a day, you know what you have.',
					"Then Monday happens. You sell some. Somebody grabs a case and forgets to write it down. A delivery shows up two boxes short and nobody says anything. By Tuesday the count is fiction, and you're back to guessing.",
					"Counting harder won't fix that. You could count every night and still be wrong by lunch.",
				],
			},
			{
				heading: "Your sales and your shelf don't talk to each other",
				copy: [
					'That is the whole problem. Your register knows what you sold. Your supplier knows what they sent. Your shelf knows what is left. You are the only one carrying messages between them.',
					'I take you out of the middle.',
					'Something sells, the number goes down. A delivery comes in, the number goes up. Nobody has to remember anything.',
				],
			},
			{
				heading: 'Then it speaks up while you can still do something',
				copy: [
					'You pick the number that makes you nervous. Three cases, ten bottles, whatever it is. When an item drops to that number, you get a text.',
					'The point is when you get it. You hear on Tuesday, with time to order, and not on Friday night with a full house.',
					"The order list is already written, too. It's sorted by supplier, so you check it, change what you want and send it.",
				],
			},
			{
				heading: 'Already have a system you like?',
				copy: [
					"Good. If your register or stock app can do the job, we keep it and I connect the missing pieces. If it can't, I'll tell you before you spend a dollar on anything new.",
					'You will still count sometimes. Things break, spoil and walk out the door. But it becomes a quick check of a few shelves, and your Sunday goes back to being Sunday.',
				],
			},
		],
		getTitle: 'What your inventory system does',
		get: [
			'Updates stock counts when you sell and when you receive',
			'Texts or emails you when an item runs low',
			'Builds a reorder list, grouped by supplier',
			'Shows every location in one place, if you have more than one',
		],
		example: {
			title: 'Low-stock text',
			rows: [
				{
					when: 'Tue 2:10 PM',
					text: '16 oz deli containers are down to 2 cases. You go through about 2 a week.',
				},
				{
					when: 'Tue 2:10 PM',
					text: 'Reorder list is ready. Reply YES to send it to your supplier.',
				},
			],
		},
		steps: [
			{
				title: 'We look at your shelves',
				text: 'You show me what you stock, where it sits and how you track it now. Messy is fine.',
			},
			{
				title: 'I connect it',
				text: 'I hook up your register and your deliveries, then we set a low number for each item that matters.',
			},
			{
				title: 'We check it against real life',
				text: 'We count a few shelves and compare. If the numbers disagree, I find out why and fix it.',
			},
		],
		form: {
			title: 'Stop finding out from customers',
			text: "Leave an email or a number. I'll ask what you stock and how you track it now.",
			button: 'Fix my inventory',
		},
		faqs: [
			{
				q: 'Will it work with the register I have?',
				a: "Often, yes. Many registers can share their sales with other software. I check yours first. If it can't, I'll tell you what your choices are and what they cost before anything changes.",
			},
			{
				q: 'Do I have to put a barcode on everything?',
				a: 'No. Barcodes help if you have hundreds of items. If you have forty, a clean list may be all you need.',
			},
			{
				q: 'Can it track ingredients, or only finished products?',
				a: 'It can do both if your recipes are written down. When you sell a dish, the system takes the ingredients off the count. It is an estimate, so you still check the expensive items by hand.',
			},
			{
				q: 'What if my staff forgets to log something?',
				a: "It happens. That's why sales and deliveries update the count on their own wherever they can, and why we keep a short spot check for the items that go missing most.",
			},
		],
		graphicAlt:
			'Animation: boxes leave a shelf as they sell, the count drops from 6 to 2, a low-stock text arrives, and a delivery fills the shelf again.',
	},
	{
		slug: 'report-creation',
		name: 'Report Creation',
		jump: 'Get your numbers without building them',
		title: 'Automated Report Creation for Small Business | Bitsof',
		description:
			'Reports that build themselves from your register, bank, books and spreadsheets, then land on your phone on the day you pick. Set up once, for you.',
		heading: 'Automated reports, finished before you sit down',
		lead: [
			'Quick question. Did you make money last week?',
			'If the answer is "let me check," this page is for you.',
		],
		story: [
			{
				heading: 'You know what comes next',
				copy: [
					'Open the register. Open the bank. Open the spreadsheet somebody named FINAL-2. Copy, paste, squint.',
					"An hour later you have a number. You're pretty sure it's right.",
					"So you do it less often. Every week turns into every month. Every month turns into whenever the accountant asks. And you run the business on a feeling in between.",
				],
			},
			{
				heading: 'The numbers already exist',
				copy: [
					"That's the annoying part. Nothing about that hour is hard. Every number you need is already written down somewhere. They're just sitting in four different places, and you're the one walking between them.",
					'A computer is very good at that walk. It does it the same way every time and it never pastes into the wrong column.',
				],
			},
			{
				heading: 'Set it up once, then just read it',
				copy: [
					'We decide together what the report should answer. What came in. What went out. What it cost you to make what you sold. Who still owes you. Most owners need fewer numbers than they think.',
					'Then I connect the places those numbers live and build the report once. After that it shows up on its own, on the day you pick, in plain words you can read on your phone.',
				],
			},
			{
				heading: 'It tells you the bad news first',
				copy: [
					"A page of numbers can hide a problem just as well as a drawer full of receipts. So when something looks off, the report says so at the top. Food cost jumped. A big customer hasn't paid. A slow day got slower.",
					"You read the first two lines and you know if today is a normal day. If it isn't, you know where to look.",
					"And if a number can't be pulled, the report says it's missing. It never fills in a guess.",
				],
			},
		],
		getTitle: 'What your reports do',
		get: [
			'Pull from your register, bank, books and spreadsheets',
			'Land in your email or texts every day, week or month',
			'Compare this week with last week, so the number means something',
			'Flag anything that looks wrong first',
		],
		example: {
			title: 'Monday report',
			rows: [
				{
					when: 'Mon 7:00 AM',
					text: 'Sales were up from last week. Food cost was up more. Look at the produce bill first.',
				},
				{ when: 'Mon 7:00 AM', text: 'Two invoices are past due. Names and amounts are below.' },
			],
		},
		steps: [
			{
				title: 'Pick the questions',
				text: 'You tell me what you wish you knew every Monday. We start with those and leave the rest out.',
			},
			{
				title: 'I connect the sources',
				text: 'Register, bank, books, spreadsheets. I set up access that can read your numbers and nothing more, wherever the tool allows it.',
			},
			{
				title: 'We match it to your old way',
				text: 'The first report runs next to the one you build by hand. When they agree, you can stop building yours.',
			},
		],
		form: {
			title: 'Get the report without the hour',
			text: "Leave an email or a number. I'll ask which numbers you wish you had every Monday.",
			button: 'Build my report',
		},
		faqs: [
			{
				q: 'What can the report pull from?',
				a: "Most registers, accounting tools and banks have some way to export or share data, and spreadsheets are easy. I check each of yours before we agree on what the report will show.",
			},
			{
				q: 'Do I have to learn a dashboard?',
				a: 'No. The report comes to you as an email or a text. If you want a page you can click around in, I can add one.',
			},
			{
				q: 'How do I know the numbers are right?',
				a: "We check the first ones against numbers you already trust. After that, the report tells you when a source didn't load, so a blank never looks like a zero.",
			},
			{
				q: 'Does this replace my bookkeeper?',
				a: 'No. Your bookkeeper keeps the books correct. This gets the numbers in front of you sooner, and it can save them some copying too.',
			},
		],
		graphicAlt:
			'Animation: numbers travel from a register, a bank, books and a spreadsheet into one report, the chart draws itself, and a note at the top says food cost is up.',
	},
	{
		slug: 'invoice-system',
		name: 'Invoice System',
		jump: 'Send bills and chase them automatically',
		title: 'Automatic Invoice System for Small Business | Bitsof',
		description:
			'An invoice system that sends the bill when the job is done, reminds customers who forget and stops when they pay. You approve the wording once.',
		heading: 'An invoice system that sends the bill and does the chasing',
		lead: [
			'The job is done. The customer is happy. The invoice is still in your head.',
			"You'll send it tonight.",
		],
		story: [
			{
				heading: 'Tonight becomes Friday',
				copy: [
					'You got home late. Then there was dinner. Then it was Friday and you had three of them to write up, and you had to scroll through your texts to remember what you quoted.',
					"Here's what that costs you. The later the bill goes out, the later the money comes in. You did the work this week. You bought the materials last week. And you're lending the customer both, for free, because you were tired.",
				],
			},
			{
				heading: 'Then comes the part everybody hates',
				copy: [
					'Asking for it.',
					'You send one friendly note. Nothing. Now you have to decide if you\'re being pushy. So you wait another week, and the second note is harder to write than the first.',
					"Most people who owe you aren't trying to dodge you. They saw the invoice in a parking lot and forgot. They need a nudge, and you need to not be the one nudging.",
				],
			},
			{
				heading: 'Let the system be the one who asks',
				copy: [
					"When you mark a job done, the invoice goes out. That minute, with the right name and the right amount.",
					"If it isn't paid by the day you chose, a polite reminder goes out. If that doesn't work, a firmer one. The day they pay, the reminders stop. Nobody gets a \"just checking in\" note an hour after they paid you.",
					'You approve the wording once, so it sounds like you on a good day.',
				],
			},
			{
				heading: 'You only step in when it matters',
				copy: [
					'A customer has a real question, or a bill gets old enough to need a phone call. You hear about those. The rest just gets paid, and you find out because the list got shorter.',
					'That list is the other thing you get. Who owes you, how much, and for how long, on one screen. No more adding it up in the truck.',
				],
			},
		],
		getTitle: 'What your invoice system does',
		get: [
			'Creates and sends the invoice when the job is done',
			'Sends reminders on the days you choose',
			"Stops the reminders as soon as it's paid",
			'Shows you who owes what, and for how long',
		],
		example: {
			title: 'One invoice, start to finish',
			rows: [
				{ when: 'Day 0', text: 'Job marked done. Invoice sent.' },
				{ when: 'Day 7', text: 'Not paid yet. Friendly reminder sent.' },
				{ when: 'Day 9', text: 'Paid. Reminders off. Books updated.' },
			],
		},
		steps: [
			{
				title: 'Show me your last few bills',
				text: 'I look at how you write them, how you send them and where they get stuck.',
			},
			{
				title: 'We write the reminders',
				text: 'How many, how far apart, how firm. Nothing goes to a customer until you approve the words.',
			},
			{
				title: 'We start with a few jobs',
				text: 'We run it on a handful of real jobs first. When you trust it, it takes the rest.',
			},
		],
		form: {
			title: 'Get paid without asking twice',
			text: "Leave an email or a number. I'll ask how you send bills today and where they get stuck.",
			button: 'Set up my invoices',
		},
		faqs: [
			{
				q: 'Do I need new invoicing software?',
				a: 'Maybe not. If you already use an accounting or invoicing tool, I start there, because many of them can do more than you have turned on. If yours falls short, I will tell you what to replace it with and what that costs.',
			},
			{
				q: 'Can I stop reminders for one customer?',
				a: 'Yes. You can pause them for any customer or any single bill. Some people you would rather call yourself.',
			},
			{
				q: 'Can customers pay online from the invoice?',
				a: 'Yes, if you want that. A payment link can go in every invoice. The card or bank fees come from the payment company you pick, and I will show them to you first.',
			},
			{
				q: 'What about deposits and partial payments?',
				a: 'Both work. The system tracks what is left and only reminds the customer about that amount.',
			},
		],
		graphicAlt:
			'Animation: an invoice fills itself in and is sent on day 0, a reminder goes out on day 7, and on day 9 it is stamped paid and the reminders stop.',
	},
	{
		slug: 'zelle-payment-management',
		name: 'Zelle Payment Management',
		jump: 'Match every Zelle payment to a bill',
		title: 'Zelle Payment Management for Small Business | Bitsof',
		description:
			'Know who paid. Each Zelle payment is logged from your bank alerts and matched to an open invoice by name and amount. When it is not sure, it asks you.',
		heading: 'Zelle payment management, so you always know who paid',
		lead: [
			'Zelle is great right up until the money lands.',
			"$450 from a name you don't recognize. No invoice number. No note.",
		],
		story: [
			{
				heading: 'Now you get to play detective',
				copy: [
					'So you scroll through your texts, trying to work out whose job that was. It turns out the customer paid from their wife\'s account. You find it, you mark it, you move on.',
					"Do that a few times a day and it's a second job.",
					"Skip it for a week and it's worse. Now there are twelve payments and nine open bills, and two of the bills are for the same amount.",
				],
			},
			{
				heading: 'Getting one wrong costs more than time',
				copy: [
					"Mark the wrong bill paid, and you just let somebody off the hook. Miss a payment, and you're chasing a customer who already paid you.",
					'They will send you the screenshot. You will apologize. It is a bad phone call, and you had it because a bank alert got buried under forty other emails.',
				],
			},
			{
				heading: 'Your bank already tells you. Something should be listening',
				copy: [
					'When a Zelle payment comes in, most banks can send you an alert. It has the name and the amount, and that is most of what you need.',
					'I set up a system that reads each alert, checks the name and the amount against your open invoices, and marks the right one paid. It remembers, too. Once you tell it that T. Tran pays for M. Tran, it knows next time.',
				],
			},
			{
				heading: "When it isn't sure, it doesn't guess",
				copy: [
					'It asks you. "$200 from R. Diaz. Two open invoices fit. Which one is it?" You answer, and it\'s done.',
					"And your money never leaves your bank. The system reads the alerts. It has no login to your account and it can't move a cent.",
					'At the end of the month you have one clean list. Who paid, how much, when, and for what. Hand it to your bookkeeper and watch their shoulders drop.',
				],
			},
		],
		getTitle: 'What your Zelle tracking does',
		get: [
			"Logs each Zelle payment from your bank's alerts",
			'Matches it to an open invoice by name and amount',
			"Asks you when a payment doesn't match anything",
			'Keeps one clean list for you or your bookkeeper',
		],
		example: {
			title: 'Payments today',
			rows: [
				{ when: '9:14 AM', text: '$450 from M. Tran. Matched to invoice 1042. Marked paid.' },
				{
					when: '11:32 AM',
					text: '$200 from R. Diaz. Two open invoices fit. Which one is it?',
				},
			],
		},
		steps: [
			{
				title: 'We check your bank alerts',
				text: 'You turn on payment alerts and show me what one looks like. That tells us what can be matched.',
			},
			{
				title: 'I connect them to your invoices',
				text: 'The alerts go to one place, and that place knows which bills are open. A simple sheet works if you have no invoice software.',
			},
			{
				title: 'We run it on real payments',
				text: 'For the first stretch it shows you each match before marking anything. You turn that off when you are ready.',
			},
		],
		form: {
			title: 'Stop playing detective',
			text: "Leave an email or a number. I'll ask which bank you use and how you track payments now.",
			button: 'Sort out my Zelle payments',
		},
		faqs: [
			{
				q: 'Can Zelle payments really be tracked automatically?',
				a: "In most cases, yes. If your bank sends an alert when a Zelle payment comes in, a system can read that alert and match it to an open invoice. If a payment doesn't match, it asks you.",
			},
			{
				q: 'Do you need my bank login?',
				a: 'No. The system works from the alerts your bank sends you. It never signs in to your bank and it cannot move money.',
			},
			{
				q: 'What if my bank sends no alerts, or the alerts leave things out?',
				a: 'Then I tell you that on the first call. Sometimes there is another way in, like a daily export. If there is no good way, I will say so and not sell you one.',
			},
			{
				q: 'Can it track checks, cash and other apps too?',
				a: 'Other payment apps that send alerts or exports can usually go in the same list. Cash and checks need someone to type them in, which takes a few seconds each.',
			},
		],
		graphicAlt:
			'Animation: a $450 payment from M. Tran is checked against a list of open invoices and marks invoice 1042 paid, then a $200 payment from R. Diaz marks invoice 1043 paid.',
		note: "Bitsof isn't affiliated with Zelle. Zelle is a trademark of Early Warning Services, LLC. What can be set up depends on the alerts your bank offers.",
	},
	{
		slug: 'email-management',
		name: 'Company Email Management',
		jump: 'Keep the shared inbox from burying you',
		title: 'Company Email Management for Small Business | Bitsof',
		description:
			'Shared inbox management for info@, billing@ and support@. Bills get filed, urgent messages reach your phone, and routine replies wait as drafts for your OK.',
		heading: "Company email management, so the important one doesn't get buried",
		lead: [
			'There is an email in your company inbox right now that you needed to see yesterday.',
			"It's sitting under a coupon for printer ink.",
		],
		story: [
			{
				heading: 'Everybody can see it, so nobody answers it',
				copy: [
					'You set up info@ so customers had one place to write. Then billing@, so the bills had a home. Then support@, because it sounded like a good idea.',
					"Now three people have the password. Maria opened the message on Monday and figured you had it. You saw that it was already opened and figured Maria had it.",
					'The customer figured you were out of business.',
				],
			},
			{
				heading: "It's never the junk that hurts you",
				copy: [
					'Most of what lands in there is harmless. Newsletters. Shipping updates. Somebody who wants to redo your website.',
					"But mixed in with all that is a supplier's invoice with a late fee on it. A receipt your bookkeeper will ask about in April. A customer whose order is wrong and whose party starts at five.",
					'They all look the same in the list. Same font, same size. So somebody has to open every one to find the three that count, and at the end of a long day that somebody is you.',
				],
			},
			{
				heading: 'What if the mail showed up already sorted?',
				copy: [
					'That is what I set up. Every message that comes in to info@, billing@ or support@ gets read and put where it belongs.',
					'Vendor invoices and receipts go in one place, with the vendor, the amount and the due date written down next to them. Newsletters go in a pile you can ignore. Nothing gets deleted, so if you ever want that ink coupon, it will be there.',
					"And the wrong order with the five o'clock party? That one comes to your phone. You decide what counts as urgent: an angry customer, a bill due tomorrow, anything from your landlord.",
				],
			},
			{
				heading: 'Then there are the ones you answer in your sleep',
				copy: [
					'Are you open Sunday? Do you deliver? Can you resend my receipt?',
					"You've typed those answers a hundred times. So the system types them for you. It writes a draft from answers you already approved, in your words, and leaves it in the thread.",
					'You read it, fix a word if you want to, and hit send. Nothing goes to a customer until a person says so.',
					"When it doesn't know the answer, it says that. It gives the message to the right person and leaves the reply blank, because a made-up answer is worse than a slow one.",
				],
			},
			{
				heading: 'Every message has a name on it',
				copy: [
					'This is the small change that fixes the Maria problem. Each message that needs a person gets one person. Everyone else can see who has it.',
					"If it's still sitting there after the time you pick, it speaks up again. You can finally close your email at night without wondering what's in it.",
				],
			},
		],
		getTitle: 'What your email system does',
		get: [
			'Sorts mail from info@, billing@, support@ or whatever addresses you use',
			'Files vendor invoices and receipts, with the amount and the due date',
			'Texts you about the messages you call urgent',
			'Drafts replies to routine questions for you to check and send',
			'Gives each message an owner, and reminds them if it sits too long',
		],
		example: {
			title: 'One morning in the inbox',
			rows: [
				{ when: '8:02 AM', text: 'billing@: Produce invoice, $386, due Friday. Filed with your bills.' },
				{ when: '8:15 AM', text: 'support@: Wrong order, event at 5 today. Texted to you.' },
				{ when: '8:31 AM', text: 'info@: "Are you open on Sunday?" Draft reply ready to send.' },
			],
		},
		steps: [
			{
				title: 'We look through the pile',
				text: 'You show me the inbox and who uses it now. We go through recent mail together and see what keeps coming in.',
			},
			{
				title: 'We write the rules',
				text: 'What counts as a bill, what counts as urgent, who gets what, and how you answer the questions you always get.',
			},
			{
				title: 'We watch it sort',
				text: 'At first it only labels mail, so you can check its work. The texts and the drafts get turned on when you trust it.',
			},
		],
		form: {
			title: 'Get to the bottom of your inbox',
			text: "Leave an email or a number. I'll ask which addresses you share and what keeps getting missed.",
			button: 'Sort out my inbox',
		},
		faqs: [
			{
				q: 'Do we have to change our email addresses?',
				a: 'No. Customers and vendors keep writing to the same addresses. If you use Gmail or Outlook for business, I start with what you have. If you use something else, I check what it can connect to before we agree on anything.',
			},
			{
				q: 'Will it send replies without me?',
				a: 'No. It writes drafts, and a person on your team sends them. If you later want one simple answer to go out on its own, like your hours, that is your call and you can turn it off again.',
			},
			{
				q: 'What if it puts something in the wrong place?',
				a: "It will happen sometimes, which is why it never deletes anything and why we start with labels only. You move the message, I fix the rule. Anything it isn't sure about stays in front of a person.",
			},
			{
				q: 'Who can read our email?',
				a: 'The people you choose. The system needs permission to read the shared inboxes, and we go over exactly what it can open before you approve it. Personal inboxes stay out unless you ask, and you can cut off the access any time.',
			},
			{
				q: 'Is this the same as cold email?',
				a: "No. This takes care of the mail people send to you. Cold email systems write to businesses you haven't met yet, from a separate address. You can have one without the other.",
			},
		],
		graphicAlt:
			'Animation: messages arrive at billing@, support@ and info@. An invoice is filed with the bills, an urgent message is texted to the owner, and a routine question gets a draft reply.',
	},
];

const frontOffice: Solution[] = [
	{
		slug: 'automatic-texting',
		name: 'Automatic Texting',
		jump: 'Text new leads back right away',
		title: 'Automatic Texting to Leads for Small Business | Bitsof',
		description:
			'Text new leads back seconds after a form or a missed call, from your business number and in your words. When they reply, the conversation is yours.',
		heading: 'Automatic texting to leads, seconds after they reach out',
		lead: [
			'Somebody needs what you sell. They call, and they get your voicemail.',
			"Then they do what you'd do. They try the next name on the list.",
		],
		story: [
			{
				heading: 'You call back at 6',
				copy: [
					"They're polite about it. They already found someone.",
					"You didn't lose on price. They never heard your price. You didn't lose on reviews either. You lost because you were on a ladder, or on the line, or with the customer in front of you. You were busy doing your job.",
					'And the worst part is that you never see most of these. A missed call with no message looks like nothing. It might have been the best job of the month.',
				],
			},
			{
				heading: 'You can\'t answer faster. Something else can go first',
				copy: [
					'So let a text go first.',
					"Seconds after a form or a missed call, your new lead hears from your business number. It says you got the message. It asks one useful question. It offers a time to talk.",
					"That's all it has to do. A person who just got an answer has a reason to stop calling down the list.",
				],
			},
			{
				heading: 'The moment they reply, it\'s you',
				copy: [
					"When they answer, it goes to your phone and you take it from there. You already know what they need, because the first question got asked while you were washing your hands.",
					"This isn't a robot pretending to be you for an hour. It says hello, asks the question and gets out of the way.",
					"If they go quiet, it can check in once or twice on the days you pick. Then it lets it go.",
				],
			},
			{
				heading: 'No spam, and no trouble',
				copy: [
					'It only texts people who contacted you and said texting is fine. Anyone can reply STOP, and it stops.',
					'Phone companies also want a business to register before it sends texts like these. The forms are dull and easy to get wrong. I do them with you, along with the consent line that goes on your website form.',
				],
			},
		],
		getTitle: 'What your lead texting does',
		get: [
			'Texts back new form leads and missed calls, even after hours',
			'Asks the first question for you, in your words',
			'Follows up if they go quiet',
			'Hands the conversation to you the moment they reply',
		],
		example: {
			title: 'Missed call, 6:42 PM',
			rows: [
				{
					when: '6:42 PM',
					text: "Hi, this is Dana's Plumbing. Sorry we missed you. What's going on, and is it urgent?",
				},
				{ when: '6:44 PM', text: 'Lead: Water heater is leaking. Can someone come tomorrow?' },
				{ when: '6:44 PM', text: "Sent to Dana's phone." },
			],
		},
		steps: [
			{
				title: 'We find where leads come in',
				text: 'Website form, phone, ads, listings. I check each one and see what happens to it today.',
			},
			{
				title: 'We write the first text',
				text: 'Short, and in your words. I handle the number, the carrier registration and the consent line.',
			},
			{
				title: 'You try it first',
				text: 'You call your own business, miss it on purpose and see what a customer sees. Then we turn it on.',
			},
		],
		form: {
			title: 'Be the first one to answer',
			text: "Leave an email or a number. I'll ask where your leads come from and who answers them now.",
			button: 'Text my leads back',
		},
		faqs: [
			{
				q: 'Is it OK to text my leads automatically?',
				a: "Yes, when they've agreed to it. The form or call has to make clear they'll get texts, and every person can reply STOP to opt out. I set up the consent wording and the business number registration that carriers ask for.",
			},
			{
				q: 'Can I keep my business number?',
				a: 'Usually. Many business numbers can be set up for texting without changing who answers the calls. If yours can\'t, we add a second local number just for texts.',
			},
			{
				q: 'How soon can it start?',
				a: 'I can build it quickly, but carriers have to approve your registration before texts go out, and that part is on their clock. I send it in first so the wait starts early.',
			},
			{
				q: 'Will people know it\'s automatic?',
				a: 'We write it so it is honest. "Sorry we missed you" is true, and so is "someone will call you back." When a real answer is needed, a real person gives it.',
			},
		],
		graphicAlt:
			"Animation: a missed call at 6:42 PM gets an automatic text back, the lead replies that the water heater is leaking, and the conversation is sent to the owner's phone.",
	},
	{
		slug: 'automatic-lead-finding',
		name: 'Automatic Lead Finding',
		jump: 'Keep a fresh list of people to call',
		title: 'Automatic Lead Finding for Small Business | Bitsof',
		description:
			'A fresh list of businesses that fit, found in public listings on a schedule. Duplicates and closed places are dropped, so you just open it and call.',
		heading: "Automatic lead finding, so there's always someone to call",
		lead: [
			"When work is slow, you look for customers. When work is busy, you don't.",
			"That's why it gets slow again.",
		],
		story: [
			{
				heading: 'The fix is boring, and it works',
				copy: [
					'Look for customers every week, no matter what. Busy week, slow week, holiday week.',
					'You knew that already. You have probably started a list before. It had twenty names on it, and it was a good list, and then a big job came in and nobody opened it again.',
				],
			},
			{
				heading: 'Finding names is the slow part',
				copy: [
					"Search the map. Click the first one. Closed. Click the next one. It's a chain, and the person who decides is in another state. Next one looks right, so now find a phone number. Copy it. Paste it. Did you already call these people in March?",
					'An afternoon of that gets you a short list and a headache, and you still haven\'t talked to anybody.',
					'You are good at the talking. The clicking is what a computer is for.',
				],
			},
			{
				heading: 'You describe a good customer. It goes and looks',
				copy: [
					'You tell me who you want more of. The kind of business, the area, the size. Think of your best customer and describe them.',
					"I set up a search that goes through public listings and directories, drops the ones that don't fit, and puts the rest in a list with a way to reach them. It runs on a schedule, so new places show up without anybody remembering to look.",
				],
			},
			{
				heading: 'A short good list beats a long bad one',
				copy: [
					"You can buy ten thousand names tomorrow. Plenty of them will be closed, wrong or already sick of hearing from people who bought the same list.",
					"This one is built for you. It's smaller. Each name has a reason to be there, and the reason is written next to it.",
					"You open it, and the first name is ready to call. That's the whole job now. Calling.",
				],
			},
		],
		getTitle: 'What your lead finder does',
		get: [
			'Searches public sources for businesses that fit your description',
			'Removes duplicates, closed businesses and bad fits',
			'Adds a phone, email or website when one is public',
			'Drops new names in your CRM or a simple sheet on a schedule',
		],
		example: {
			title: 'New this week',
			rows: [
				{
					when: 'Fit',
					text: 'Restaurant, opened last month, 4 miles away. Phone and website found.',
				},
				{ when: 'Fit', text: "Catering company, 2 locations. Owner's email is on their site." },
				{ when: 'Skipped', text: 'Closed permanently.' },
			],
		},
		steps: [
			{
				title: 'Describe your best customer',
				text: 'What they do, where they are, how big. Also who you never want to hear from again.',
			},
			{
				title: 'I build the search',
				text: 'We look at the first batch together. You say yes or no to each name, and I tighten the search from your answers.',
			},
			{
				title: 'It keeps running',
				text: 'New names arrive on the day you pick, in the place you already work. You call.',
			},
		],
		form: {
			title: 'Fill the list before it gets slow',
			text: "Leave an email or a number. I'll ask who your best customer is and we'll look for more of them.",
			button: 'Find me leads',
		},
		faqs: [
			{
				q: 'Where do the leads come from?',
				a: "Public places: business listings, directories, license records and the companies' own websites. Which ones we use depends on who you sell to and what each source allows.",
			},
			{
				q: 'How many leads will I get?',
				a: "It depends on your area and how picky you are, so I won't make up a number. We run a first search together and you will see what is out there.",
			},
			{
				q: 'Does it work if I sell to homeowners?',
				a: 'This one is built for selling to businesses. If your customers are homeowners, answering the leads you already get faster is usually the better first step.',
			},
			{
				q: 'Can it contact them for me?',
				a: "It can feed a cold email system, which is a separate setup. It won't send automatic texts to them, because they haven't agreed to get texts from you.",
			},
		],
		graphicAlt:
			'Animation: a search circle moves across a map of businesses, the ones that fit are marked and added to a list, and a closed one is crossed out.',
	},
	{
		slug: 'cold-email-systems',
		name: 'Cold Email Systems',
		jump: 'Start new conversations every week',
		title: 'Cold Email Systems for Small Business | Bitsof',
		description:
			'Short, plain cold emails sent a few at a time from their own address, with follow-ups that stop at a reply or an opt-out. Written with you, run for you.',
		heading: 'Cold email systems that sound like you wrote them',
		lead: [
			'You\'ve seen bad cold email. "Hope this finds you well."',
			'You deleted it before the second line. So did everyone else.',
		],
		story: [
			{
				heading: 'So why would anyone answer yours?',
				copy: [
					'Because a good one doesn\'t read like that.',
					"A good one is short. It says why you're writing to them and not to everybody. It asks one easy question, the kind you can answer from your phone while standing in line.",
					"You could write one right now. Picture walking into their shop. What would you say in the first ten seconds? That's the email.",
				],
			},
			{
				heading: 'Writing one is easy. The next part isn\'t',
				copy: [
					'You have to write them every week. You have to send them at a sane pace. You have to follow up on time, because most people who don\'t answer are just busy. And you have to remember who said what, so you don\'t follow up with somebody who told you yes on Tuesday.',
					'That is where it falls apart. It gets done for two weeks, then a truck breaks down, and that is the end of it.',
				],
			},
			{
				heading: "That's the part I automate",
				copy: [
					'We write the emails together, in your words. The system sends a few at a time from an address set up just for this, so your main inbox stays out of it.',
					"It follows up on its own. It stops when someone replies, and it stops when someone opts out. Every email has your business address in it and a way to say no thanks, because the law asks for that and because it's decent.",
					'Replies come to you. A person wrote back, so a person should answer.',
				],
			},
			{
				heading: "What I won't promise",
				copy: [
					'A number of replies. Nobody honest can give you one before the first email goes out.',
					"What I will do is show you what went out and what came back. If nobody answers, we change the question. If they aren't the right people, we change the list. Then we go again.",
					'It is slow at first and it is supposed to be. A new address that sends hundreds of emails on day one ends up in the spam folder.',
				],
			},
		],
		getTitle: 'What your cold email system does',
		get: [
			'Sends short, plain emails to a list that fits',
			'Follows up on its own, then stops at a reply',
			'Includes your business address and a way to opt out in every email',
			'Puts every reply in front of you',
		],
		example: {
			title: 'First email',
			rows: [
				{ when: 'Subject', text: 'your Friday deliveries' },
				{
					when: 'Body',
					text: "Saw you opened a second spot in Fremont. Who handles your container orders now? I can get you a price by tomorrow if it's useful.",
				},
			],
		},
		steps: [
			{
				title: 'Pick who and why',
				text: 'We choose a small group with something in common, and one honest reason to write to them.',
			},
			{
				title: 'I set up the sending',
				text: 'A separate address, the settings that prove it is really you, and a slow start so it builds a good name.',
			},
			{
				title: 'We read the replies',
				text: 'You answer the people. I look at what worked, and we change one thing at a time.',
			},
		],
		form: {
			title: 'Start with one good email',
			text: "Leave an email or a number. I'll ask who you want to reach and what you'd say to them in person.",
			button: 'Set up my cold email',
		},
		faqs: [
			{
				q: 'Is cold email legal?',
				a: 'In the United States, emailing a business you have never met is allowed if you follow the rules: be honest about who you are, include your mailing address, and stop when someone opts out. Other countries can be stricter, so tell me if you sell outside the US.',
			},
			{
				q: 'Will it hurt my regular email?',
				a: "That's why we don't use it. The system sends from a separate address on its own domain, so your everyday email isn't the one doing the sending.",
			},
			{
				q: 'Do I need my own list?',
				a: 'No. If you have one, we clean it up first. If you don\'t, automatic lead finding can build one that fits.',
			},
			{
				q: 'How long before I see replies?',
				a: 'Give it a few weeks. A new address has to start slow, and follow-ups need time to land. You will see what is being sent the whole way.',
			},
		],
		graphicAlt:
			'Animation: emails go out one at a time to three businesses. One replies, one gets a follow-up and then replies, and one opts out, and sending stops for each.',
	},
];

export const SOLUTION_GROUPS = [
	{
		id: 'back-office',
		name: 'Back-Office Automation',
		heading: 'The work your customers never see',
		intro: [
			"Restaurants call it back-of-house. It's the counting, the reports, the bills, checking who paid, and the inbox nobody wants to open.",
			'Nobody thanks you for doing it. Skip it for a week and everybody notices.',
		],
		solutions: backOffice,
	},
	{
		id: 'front-office',
		name: 'Front-Office Automation',
		heading: 'The work that brings customers in',
		intro: [
			"A tidy back office is nice, but it doesn't make the phone ring.",
			'This is the part your customers do see: who you reach, how fast you answer, and whether you follow up.',
		],
		solutions: frontOffice,
	},
];

export const solutionHref = (slug: string) => `/solutions/${slug}`;
