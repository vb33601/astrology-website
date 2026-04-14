export const zodiacSigns = [
  {
    id: 'aries',
    name: 'Aries',
    symbol: '♈',
    dateRange: 'Mar 21 - Apr 19',
    element: 'Fire',
    quality: 'Cardinal',
    rulingPlanet: 'Mars',
    traits: ['Leadership', 'Courage', 'Passion', 'Determination'],
    description: 'Bold and ambitious, Aries dives headfirst into even the most challenging situations.'
  },
  {
    id: 'taurus',
    name: 'Taurus',
    symbol: '♉',
    dateRange: 'Apr 20 - May 20',
    element: 'Earth',
    quality: 'Fixed',
    rulingPlanet: 'Venus',
    traits: ['Reliable', 'Patient', 'Practical', 'Devoted'],
    description: 'Taurus is an earth sign represented by the bull. Like their celestial spirit animal, Taureans enjoy relaxing in serene, bucolic environments.'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    symbol: '♊',
    dateRange: 'May 21 - Jun 20',
    element: 'Air',
    quality: 'Mutable',
    rulingPlanet: 'Mercury',
    traits: ['Adaptable', 'Versatile', 'Intellectual', 'Communicative'],
    description: 'Gemini represents two different personalities in one and you will never be sure which one you will face.'
  },
  {
    id: 'cancer',
    name: 'Cancer',
    symbol: '♋',
    dateRange: 'Jun 21 - Jul 22',
    element: 'Water',
    quality: 'Cardinal',
    rulingPlanet: 'Moon',
    traits: ['Intuitive', 'Emotional', 'Protective', 'Imaginative'],
    description: 'Cancer is a cardinal water sign. Represented by the crab, this oceanic crustacean seamlessly weaves between the sea and shore.'
  },
  {
    id: 'leo',
    name: 'Leo',
    symbol: '♌',
    dateRange: 'Jul 23 - Aug 22',
    element: 'Fire',
    quality: 'Fixed',
    rulingPlanet: 'Sun',
    traits: ['Creative', 'Passionate', 'Generous', 'Cheerful'],
    description: 'Roll out the red carpet because Leo has arrived. Leo is represented by the lion and these spirited fire signs are the kings and queens of the celestial jungle.'
  },
  {
    id: 'virgo',
    name: 'Virgo',
    symbol: '♍',
    dateRange: 'Aug 23 - Sep 22',
    element: 'Earth',
    quality: 'Mutable',
    rulingPlanet: 'Mercury',
    traits: ['Analytical', 'Practical', 'Diligent', 'Reliable'],
    description: 'Virgo is an earth sign historically represented by the goddess of wheat and agriculture, an association that speaks to Virgo\'s deep-rooted presence in the material world.'
  },
  {
    id: 'libra',
    name: 'Libra',
    symbol: '♎',
    dateRange: 'Sep 23 - Oct 22',
    element: 'Air',
    quality: 'Cardinal',
    rulingPlanet: 'Venus',
    traits: ['Diplomatic', 'Fair-minded', 'Social', 'Gracious'],
    description: 'Libra is an air sign represented by the scales, an association that reflects Libra\'s fixation on balance and harmony.'
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    symbol: '♏',
    dateRange: 'Oct 23 - Nov 21',
    element: 'Water',
    quality: 'Fixed',
    rulingPlanet: 'Pluto',
    traits: ['Resourceful', 'Brave', 'Passionate', 'Stubborn'],
    description: 'Scorpio is a water sign that uses emotional energy as fuel, cultivating powerful wisdom through both the physical and unseen realms.'
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    symbol: '♐',
    dateRange: 'Nov 22 - Dec 21',
    element: 'Fire',
    quality: 'Mutable',
    rulingPlanet: 'Jupiter',
    traits: ['Generous', 'Idealistic', 'Humorous', 'Free-spirited'],
    description: 'Sagittarius is represented by the archer, a half-man half-horse centaur. Sagittarians launch their many pursuits like blazing arrows, chasing after geographical, intellectual, and spiritual adventures.'
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    symbol: '♑',
    dateRange: 'Dec 22 - Jan 19',
    element: 'Earth',
    quality: 'Cardinal',
    rulingPlanet: 'Saturn',
    traits: ['Disciplined', 'Responsible', 'Self-control', 'Good managers'],
    description: 'The last earth sign of the zodiac, Capricorn is represented by the sea goat, a mythological creature with the body of a goat and tail of a fish.'
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    symbol: '♒',
    dateRange: 'Jan 20 - Feb 18',
    element: 'Air',
    quality: 'Fixed',
    rulingPlanet: 'Uranus',
    traits: ['Progressive', 'Original', 'Independent', 'Humanitarian'],
    description: 'Despite the "aqua" in its name, Aquarius is actually the last air sign of the zodiac. Aquarius is represented by the water bearer, the mystical healer who bestows water, or life, upon the land.'
  },
  {
    id: 'pisces',
    name: 'Pisces',
    symbol: '♓',
    dateRange: 'Feb 19 - Mar 20',
    element: 'Water',
    quality: 'Mutable',
    rulingPlanet: 'Neptune',
    traits: ['Compassionate', 'Artistic', 'Intuitive', 'Gentle'],
    description: 'Pisces is a water sign represented by two fish swimming in opposite directions. This symbolizes Pisces\' constant division of attention between fantasy and reality.'
  }
];

export const services = [
  {
    id: 1,
    title: 'Personal Problem Consultation',
    description: 'Are you facing personal dilemmas, life decisions, or feeling stuck? Let us analyze your birth chart to find clarity and direction for your life path.',
    price: '₹1,500',
    duration: '45 min',
    icon: 'Sparkles'
  },
  {
    id: 2,
    title: 'Health & Wellness Reading',
    description: 'Astrological insights into your health patterns, potential vulnerabilities, and favorable periods for healing and wellness practices.',
    price: '₹1,200',
    duration: '40 min',
    icon: 'Sun'
  },
  {
    id: 3,
    title: 'Relationship & Marriage Guidance',
    description: 'Understanding compatibility, timing for marriage, resolving marital conflicts, or finding the right partner through detailed compatibility analysis.',
    price: '₹2,000',
    duration: '60 min',
    icon: 'Heart'
  },
  {
    id: 4,
    title: 'Career & Education Counseling',
    description: 'Confused about your career path? Get guidance on suitable professions, job changes, promotions, education choices, and favorable timing.',
    price: '₹1,500',
    duration: '45 min',
    icon: 'Briefcase'
  },
  {
    id: 5,
    title: 'Finance & Prosperity Reading',
    description: 'Astrological guidance on wealth accumulation, investments, property decisions, debt management, and favorable periods for financial growth.',
    price: '₹1,800',
    duration: '50 min',
    icon: 'Calendar'
  },
  {
    id: 6,
    title: 'Complete Life Analysis',
    description: 'Comprehensive birth chart reading covering all aspects of life - health, career, relationships, finances, and spiritual growth with remedies.',
    price: '₹3,500',
    duration: '90 min',
    icon: 'Star'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Anita Sharma',
    sign: 'Leo',
    text: 'Dr. Ramadevi helped me through a very difficult time in my marriage. Her guidance was not just astrologically sound but also deeply compassionate. The remedies she suggested truly worked!',
    rating: 5
  },
  {
    id: 2,
    name: 'Ravi Kumar',
    sign: 'Capricorn',
    text: 'I was confused about my career for years. After my consultation, I finally understood why I was facing obstacles and what steps to take. Now I am in a much better position professionally.',
    rating: 5
  },
  {
    id: 3,
    name: 'Meera Patel',
    sign: 'Pisces',
    text: 'My mother had health issues that doctors could not fully explain. Dr. Ramadevi identified the planetary influences and suggested timing for treatment. Her insights were remarkably accurate.',
    rating: 5
  },
  {
    id: 4,
    name: 'Suresh Iyer',
    sign: 'Virgo',
    text: 'The financial reading helped me understand when to invest and when to hold back. Her predictions about my business were spot on. Grateful for her wisdom and patience.',
    rating: 5
  },
  {
    id: 5,
    name: 'Lakshmi Reddy',
    sign: 'Cancer',
    text: 'Dr. Ramadevi has a motherly approach that makes you feel comfortable sharing your problems. Her remedies are practical and her predictions have been very accurate for my family.',
    rating: 5
  },
  {
    id: 6,
    name: 'Karthik Nair',
    sign: 'Scorpio',
    text: 'I consulted her for my daughter education and career prospects. The guidance we received helped her choose the right field. Today she is thriving in her career. Highly recommended!',
    rating: 5
  }
];

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Zodiac', href: '/#zodiac' },
  { name: 'Services', href: '/#services' },
  { name: 'About', href: '/#about' },
  { name: 'Our Team', href: '/#team' },
  { name: 'Contact', href: '/#contact' }
];

export const teamMembers = [
  {
    id: 1,
    name: 'Dr. Ramadevi A',
    role: 'Lead Astrologer & Founder',
    qualifications: 'Ph.D. in Astrology',
    experience: '5-10 years',
    description: 'Dr. Ramadevi A is the heart of Jyotish Seva. With a Ph.D. in Astrology and over a decade of experience, she provides compassionate guidance to hundreds of families seeking clarity in their personal, health, relationship, career, and financial matters.',
    email: 'rama.rao.devi@gmail.com',
    phone: '+91 7349629856',
    image: '🙏',
    color: 'from-primary-500 to-primary-700',
    address: '80/2, Samruddhi, Lalbagh Siddapura, Jayanagar 1st block, Bengaluru - 560011 Karnataka'
  },
  {
    id: 2,
    name: 'Vikas S Bhardwaj',
    role: 'Senior Director - Product Strategy',
    qualifications: 'Senior Director at Meta',
    experience: '15-20 years',
    description: 'Vikas brings 15-20 years of expertise in AI, Machine Learning, and Deep Learning from his role as Senior Director at Meta. He drives the product planning and strategic vision, ensuring the platform leverages cutting-edge technology to serve clients better.',
    email: 'vikas24@gmail.com',
    phone: '+1 6505129789',
    image: '💼',
    color: 'from-blue-500 to-blue-700',
    address: null
  },
  {
    id: 3,
    name: 'Vaibhav S Bhardwaj',
    role: 'Product Implementation Lead',
    qualifications: 'Full Stack Developer',
    experience: '4-5 years',
    description: 'Vaibhav is responsible for turning vision into reality. With 4-5 years of full-stack development experience, he handles all technical implementation, ensuring the platform is robust, user-friendly, and accessible to everyone seeking astrological guidance.',
    email: 'vb33601@outlook.com',
    phone: '+91 9958048761',
    image: '💻',
    color: 'from-green-500 to-green-700',
    address: null
  },
  {
    id: 4,
    name: 'Seshagiri Rao',
    role: 'Finance & Operations Advisor',
    qualifications: 'Retired Globacom Official',
    experience: '15-20 years',
    description: 'Seshagiri Rao brings 15-20 years of experience in Finance and Mobile Money from his tenure at Globacom in Nigeria. He oversees financial planning, operational strategy, and ensures sustainable growth for the consultancy.',
    email: 'snsrao@gmail.com',
    phone: '+91 9560029519',
    image: '📊',
    color: 'from-orange-500 to-orange-700',
    address: null
  }
];

// Email recipients for form submissions
export const emailRecipients = [
  'rama.rao.devi@gmail.com',
  'vikas24@gmail.com',
  'vb33601@outlook.com',
  'snsrao@gmail.com'
];
