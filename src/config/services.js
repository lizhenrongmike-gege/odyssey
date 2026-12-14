// The four services, in display order. This one list feeds the homepage
// services section, the Services page and the About page tiles.
// TODO(review copy): all wording below is a first draft for the team to edit.

const IMG = '/assets/images/cilo';

// One Content Filming gallery picture: the full image plus its small thumbnail.
const filming = (name, alt, position) => ({
	src: `${IMG}/services/content-filming/${name}.jpg`,
	thumb: `${IMG}/services/content-filming/thumbs/${name}.jpg`,
	alt,
	position,
});

export const services = [
	{
		name: 'Social Media Operation',
		slug: 'social-media-operation',
		tone: 'sage',
		barTone: 'olive',
		// TODO(review copy)
		summary: 'Account management, posting, community engagement and replies.',
		tagline: 'Your accounts, run every day by people who know the brand.',
		body: 'We take over the day-to-day of your social accounts: planning the calendar, publishing on schedule and answering the people who comment and message. You approve the plan each month and we handle the rest. The feed stays active and consistent, including the weeks when your own team has no time for it.',
		items: [
			{ term: 'Account management', desc: 'Profile setup and upkeep, and one team that looks after every channel.' },
			{ term: 'Content calendar', desc: 'A monthly plan of posts, agreed with you before anything is published.' },
			{ term: 'Posting', desc: 'Captions, formatting and publishing on a fixed schedule.' },
			{ term: 'Community engagement', desc: 'Replies to comments and direct messages in your brand voice.' },
			{ term: 'Monthly review', desc: 'What was posted, how it performed and what changes next month.' },
		],
		goodFor: 'Brands with good content and no time to run their accounts.',
		// Two images, cross-faded.
		images: [
			{
				src: `${IMG}/services/social-media-operation-boards.jpg`,
				alt: 'Planning boards laid out together: a campaign roadmap, an Instagram feed layout, a content calendar, a performance overview, a hashtag bank and a monthly plan',
			},
			{
				src: `${IMG}/services/social-media-operation-dashboard.jpg`,
				alt: 'A CILO Media Studio dashboard screen titled "Creator Discovery", listing creators with their platforms and audience figures',
				position: 'top',
			},
		],
		link: { label: 'Book a discovery call', href: '/contact' },
	},
	{
		name: 'Paid Ads',
		slug: 'paid-ads',
		tone: 'night',
		// A deeper yellow than the butter panel above it. Not oxblood: the Content
		// Filming block directly below is oxblood.
		barTone: 'ochre',
		// TODO(review copy)
		summary: 'Data-driven campaigns across Meta, Google, Instagram, LinkedIn and Shopify.',
		tagline: 'Campaigns managed against a number you care about.',
		body: 'Every campaign starts with a target: sales, bookings or qualified leads. We set up tracking first, test creative and audiences in small batches, then move budget toward what is working. Spend and results sit side by side in the same report, so you always know what the money did.',
		items: [
			{ term: 'Campaign setup', desc: 'Account structure, tracking and conversion events, checked before any spend.' },
			{ term: 'Creative testing', desc: 'Several versions of each ad, compared on results and replaced when they tire.' },
			{ term: 'Targeting', desc: 'New audiences, lookalikes and retargeting for people who already visited.' },
			{ term: 'Budget management', desc: 'Weekly adjustments that move spend to the best-performing ads.' },
			{ term: 'Reporting', desc: 'Spend, results and cost per result, in plain language.' },
		],
		goodFor: 'Online stores and local brands ready to put budget behind growth.',
		// Big-number visual shown beside the Paid Ads copy. These are TARGETS set a
		// little above published industry averages (WordStream and Triple Whale 2026
		// benchmark reports), not client results, and the panel is labelled that way.
		// TODO(client): paid ads stats — replace with real, approved client results,
		// then change statsTitle to 'Results'.
		statsTitle: 'What we aim for',
		stats: [
			{ value: '2.2x', label: 'Target return on ad spend for online stores. Industry median: 1.9x.' },
			{ value: 'Under $60', label: 'Target cost per lead on search ads. Industry average: about $67.' },
			{ value: '9%+', label: 'Target click-to-lead conversion rate. Industry average: about 8%.' },
		],
		// Shown as text chips. Swap for logo files here if they are supplied later.
		platforms: ['Meta', 'Google', 'Instagram', 'LinkedIn', 'Shopify'],
		link: { label: 'Talk to us about ads', href: '/contact' },
	},
	{
		name: 'Content Filming',
		slug: 'content-filming',
		tone: 'oxblood',
		barTone: 'butter',
		// TODO(review copy)
		summary: 'Photography and production video, shot on location.',
		tagline: 'Photography and production video, made on location.',
		body: 'We photograph and film your real space, your real product and your real people. Each shoot is planned around where the content will run, so one day on set can supply the website, the ads and the next month of posts. Editing, colour and captions are done in-house.',
		items: [
			{ term: 'Photography', desc: 'Food, product, interiors and portraits, lit and styled on site.' },
			{ term: 'Production video', desc: 'Brand films and promotional videos, from shot list to final cut.' },
			{ term: 'Short-form video', desc: 'Vertical clips shot and edited for Reels and TikTok.' },
			{ term: 'Content days', desc: 'A recurring shoot that keeps a library of new material ready to post.' },
		],
		goodFor: 'Restaurants, salons, shops and product brands that need to be seen properly.',
		// Shown as a gallery with a thumbnail strip. Order here is the order on the
		// page. The third value says which part of a photo to keep when it is cropped
		// to fill the frame: posters with a title at the top are held by their top edge.
		// To add a picture, put it in services/content-filming/ with a small copy in thumbs/.
		gallery: true,
		images: [
			filming('salmon-torch', 'A blowtorch searing a block of salmon on a wooden board', 'center 20%'),
			filming('food-brand-story', 'Poster reading "Turning Great Food into a Brand Story": shrimp and vegetables tossed in a flaming wok', 'top'),
			filming('grill-kitchen', 'A cook in a black apron tending meat on a smoking grill in a restaurant kitchen'),
			filming('behind-every-bite', 'Poster reading "Behind Every Bite": a gloved hand basting meat on a charcoal grill', 'top'),
			filming('thanksgiving-specials', 'Poster for a barbecue restaurant reading "Thanksgiving Specials": spice shaken over skewers on a grill', 'top'),
			filming('tea-counter', 'Staff in green uniforms preparing drinks behind the counter of a bubble-tea shop'),
			filming('crystal-jewelry', 'Poster reading "A Visual Story for a Crystal Jewelry Brand": a hand wearing bead bracelets held in a stream', 'top'),
			filming('skincare-treatment', 'A facial treatment: a device held to a client’s cheek'),
			filming('cabinetry-case-study', 'Poster reading "A Cabinetry Marketing Case Study": a grey stone kitchen island and steel appliances'),
			filming('product-to-demand', 'Poster reading "From Product to Real Demand": a bright kitchen with a marble island and leather stools', 'top'),
			filming('wall-panels', 'Four samples of fluted wall panelling in grey, walnut, oak and ash finishes'),
		],
		link: { label: 'See the work', href: '/work' },
	},
	{
		name: 'Creator Partnership',
		slug: 'creator-partnership',
		tone: 'periwinkle',
		barTone: 'night',
		// TODO(review copy)
		summary: 'Influencer and creator collaborations, from shortlist to published post.',
		tagline: 'The right creators, briefed properly and managed to the last post.',
		body: 'We find creators whose audience matches your customers, not just the ones with the biggest follower counts. We handle outreach, briefs, scheduling and approvals, and we check that what gets published matches what was agreed. You get the content and a summary of how each collaboration performed.',
		items: [
			{ term: 'Creator sourcing', desc: 'A shortlist chosen for audience fit, location and past work.' },
			{ term: 'Outreach & negotiation', desc: 'We contact creators, agree deliverables and handle the paperwork.' },
			{ term: 'Briefing', desc: 'A clear brief covering the message, the must-haves and the deadline.' },
			{ term: 'Campaign management', desc: 'Visits, shipping, approvals and posting dates, coordinated by us.' },
			{ term: 'Results summary', desc: 'Reach and engagement for every creator, collected in one place.' },
		],
		goodFor: 'Openings, product launches and brands that want trusted voices talking about them.',
		// Two posters, cross-faded. Both are held by their top edge so the titles are never cropped.
		images: [
			{
				src: `${IMG}/services/creator-partnership-workspace.jpg`,
				alt: 'Poster headed "Creator Partnership": a laptop showing a grid of creator videos, a phone on a tripod recording a creator, a notebook and a coffee',
				position: 'top',
			},
			{
				src: `${IMG}/services/creator-partnership-sourcing.jpg`,
				alt: 'Poster titled "Creator Sourcing": dashboard screens for creator discovery, a campaign overview, creator performance and a creator database',
				position: 'top',
			},
		],
		link: { label: 'Book a discovery call', href: '/contact' },
	},
];
