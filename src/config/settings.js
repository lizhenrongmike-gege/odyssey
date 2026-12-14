export default {
	title: `Cilo Media Studio | Influencer & Social Media Marketing Agency`,
	description: `Cilo Media Studio is a Bay Area marketing agency specializing in social media operation, paid ads, content filming, and creator partnerships.`,
	url: `https://cilomediastudio.com`, // No trailing slash!
	name: `Cilo Media Studio LLC`, // Legal entity name — used for the footer copyright. Keep this identical to the LLC registration and Meta Business Manager.
	enableThemeSwitcher: false,
	showPlug: false, // Hides the theme author's plug in the footer.

	// Real, verifiable business identity. Meta cross-checks these during Business
	// Verification, so they must be accurate and identical everywhere they appear.
	// Fill every TODO with a real value before launch — never guess these.
	business: {
		legalName: `Cilo Media Studio LLC`,
		pointOfContact: `Chloe Lyu`,
		address: `2755 Country Dr, Ste 244, Fremont, CA 94536`,
		phone: `(415) 988-0185`,
		phoneHref: `+14159880185`,
		// The company's contact address. It is NOT shown on the marketing pages
		// (visitors use the form or the phone number); it appears only on the legal
		// pages, which need a working contact, and it is where the form delivers.
		email: `chloe@cilomediastudio.com`,
		// The contact form posts to FormSubmit (formsubmit.co), which forwards each
		// submission to the address in this URL. No account is needed. The address
		// was confirmed on 13 Dec 2026 and a test from the local preview arrived.
		// If FormSubmit asks to confirm again after launch (first submission from the
		// live domain), click the link in that email. The confirmation email also
		// gives a random string that can replace the address here, to keep it out of
		// the page source.
		contactFormEndpoint: `https://formsubmit.co/chloe@cilomediastudio.com`,
	},
};
