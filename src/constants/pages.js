import { assets } from "../assets/assets"

export const pages = {
    home_page: {
        students_say_video: {
            title: "What Our Students Says",
            p1: "Hear from Our Students: Turning Aspirations into Technological",
            p2: "Breakthroughs for Everyone.",
            highlights: ["Says"],
            videos: [
                { id: 1, title: 'Student Highlights: Their Journey with Us', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/vLlD6MxPGGM/hqdefault.jpg', youtubeId: 'vLlD6MxPGGM' },
                { id: 2, title: 'From Confused to Clear: Clarity Through Mentorship🤝', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/yjN8BcnCShM/hqdefault.jpg', youtubeId: 'yjN8BcnCShM' },
                { id: 3, title: 'No Placement Scams ❌ Value is Our Big Promise ❤', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/0byxBZjb7DA/hqdefault.jpg', youtubeId: '0byxBZjb7DA' },
                { id: 4, title: 'No IT Background? No Worry 🤍 | Real Wins from Non-IT Students ', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/olgqBQ1cNuk/hqdefault.jpg', youtubeId: 'olgqBQ1cNuk' },
                { id: 5, title: 'We’re Affordable 💎 But Never Cheap in Value 🤍', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/_AFxkykDCzo/hqdefault.jpg', youtubeId: '_AFxkykDCzo' },

            ],
        },
    },
    testimonial_page: {
        students_say_video: {
            title: "What Our Students Are Saying ?",
            p1: "Hear from Our Students: Turning Aspirations into Technological",
            p2: "Breakthroughs for Everyone.",
            highlights: ["Saying"],
            videos: [
                { id: 1, title: 'Student Highlights: Their Journey with Us', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/vLlD6MxPGGM/hqdefault.jpg', youtubeId: 'vLlD6MxPGGM' },
                { id: 2, title: 'From Confused to Clear: Clarity Through Mentorship🤝', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/yjN8BcnCShM/hqdefault.jpg', youtubeId: 'yjN8BcnCShM' },
                { id: 3, title: 'No Placement Scams ❌ Value is Our Big Promise ❤', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/0byxBZjb7DA/hqdefault.jpg', youtubeId: '0byxBZjb7DA' },
                { id: 4, title: 'No IT Background? No Worry 🤍 | Real Wins from Non-IT Students ', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/olgqBQ1cNuk/hqdefault.jpg', youtubeId: 'olgqBQ1cNuk' },
                { id: 5, title: 'We’re Affordable 💎 But Never Cheap in Value 🤍', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/_AFxkykDCzo/hqdefault.jpg', youtubeId: '_AFxkykDCzo' },

            ],
        },
    },
    marketing_affilate: {
        hero_description: "With affiliate marketing, you promote products online and earn passive commissions. There are no products to ship, no boss to answer to just income that grows while you sleep.",
        hero_bg: assets.hero_bg,
        hero_bg_mobile: assets.hero_bg_mobile,
        system_section: {
            system_desc: {
                p1: "Every day, millions of people wake up, go to jobs they don’t love, ",
                p2: "and come home exhausted and You're told to"
            },
            feature: [
                {
                    i1: assets.lightning_stand,
                    para: "Work hard."
                },
                {
                    i1: assets.tools_ladder,
                    para: "Climb the ladder."
                },
                {
                    i1: assets.calendar_clock,
                    para: "Wait years for a raise."
                },
            ],
            broken: [
                {
                    img: assets.problem,
                    bg: "#400000",
                    list_bg: "#330D0D",
                    head: "The  Real  Problem",
                    para: "You’re trading time for money in a system that doesn’t scale with your effort. And when you try to escape that grind, you're hit with:",
                    sym: assets.dangerous,
                    rev: ["Sketchy side hustles that don’t work", "No guidance, no support, and no results", "Courses that overpromise and underdeliver"]
                },
                {
                    img: assets.solution,
                    bg: "#333333",
                    list_bg: "#2D2D2D",
                    head: "The  Solution",
                    para: "Instead of creating your own product, you promote products online and earn passive commissions. No shipping. No handling. No inventory. No boss. This is how people are:",
                    sym: assets.safe,
                    rev: ["Making ₹40K–₹50K/month", "Creating income streams that grow while they sleep", "Working from anywhere with just Wi-Fi and a laptop"]
                },
            ]
        },
        works: {
            work_desc: {
                head: "How It Works ?",
                highlights: ["Works", "?"],
                p1: "Affiliate marketing sounds complicated. It’s not. Here’s how you",
                p2: "start earning in 4 simple steps:"
            },
            work_steps: [
                {
                    step_no: "01",
                    head: "Learn the System",
                    para: "Get instant access to our step by step training videos. We break everything down even if you’ve never done this before.",
                    img: assets.step_1
                },
                {
                    step_no: "02",
                    head: "Choose Winning Products",
                    para: "Learn how to find high-converting affiliate products that people already want to buy. We even give you done for you options to get started faster.",
                    img: assets.step_2
                },
                {
                    step_no: "03",
                    head: "Set Up Your Funnel",
                    para: "Build a simple one-page website (we show you how, click by click).Use our templates to launch fast.",
                    img: assets.step_3
                },
                {
                    step_no: "04",
                    head: "Start Driving Traffic & Earning",
                    para: "Promote your links using the strategies we teach on Instagram, WhatsApp, Telegram, YouTube, and more. Watch commissions hit your account even while you sleep.",
                    img: assets.step_4
                },
            ]
        },
        mentor_section: {
            ment_img: assets.ment,
            ment_detail: {
                name: "Sridhar",
                logo: assets.ins_ex_logo,
                domain: "(Digital creator, Affiliate Marketing Coach)",
                course_detail: [
                    {
                        i: assets.star_outline,
                        para: "4.7 Ratings"
                    },
                    {
                        i: assets.stud_outline,
                        para: "1025 Students"
                    },
                    {
                        i: assets.book_outline,
                        para: "1 Course"
                    },
                ],
                social_media: [
                    { logo: assets.insta, name: 'Instagram', link_i: assets.link_icon, link: "https://www.instagram.com" },
                    { logo: assets.youtube, name: 'YouTube', link_i: assets.link_icon, link: "https://www.youtube.com" },
                ],
                desc1: "A college broken kid with unstable internet and a passion for tech education at the age of 21, I founded Expertisor Academy to transform traditional education making it core, accessible, and fun to learn directly from top tech creator mentors.",
                desc2: "I’ve Been Exactly Where You Are. A few years ago, I was working in a corporate job with",
                pathway: [
                    {
                        bg: "#1C1C1C",
                        icon: assets.path1,
                        para: "No clear direction"
                    },
                    {
                        bg: "#1C1C1C",
                        icon: assets.path2,
                        para: "Tried everything freelancing, dropshipping, crypto"
                    },
                    {
                        bg: "#1C1C1C",
                        icon: assets.path3,
                        para: "Lost time, money and confidence"
                    },
                ],
                desc3: "Then I Discovered Affiliate Marketing and I started learning the right strategies, built my first funnel, and earned my first ₹2,000, then ₹10,000, then ₹50,000+.",
                desc4: "Now, I earn passive commissions, help others do the same and live life on my own terms."
            },
            ment_info: [
                {
                    head: "students trained",
                    num: "1000+",
                    i: assets.hat
                },
                {
                    head: "Earned in affiliate commissions",
                    num: "₹ 10,00,000+",
                },
                {
                    head: "Followers on Instagram",
                    num: "225K +",
                    i: assets.per
                },
                {
                    head: "Average reviews ",
                    num: "4.5",
                    i: assets.kid_stars
                },
            ],
            income_proof: [
                {
                    img: assets.Amazon,
                    logo: assets.am,
                    name: "Amazon",
                    price: "₹1,44,295",
                    desc: "Total Affiliate Income"
                },
                {
                    img: assets.Meesho,
                    logo: assets.meesh,
                    name: "Meesho",
                    price: "₹58,294",
                    desc: "Total Affiliate Income"
                },
                {
                    img: assets.Wishlink,
                    logo: assets.whish,
                    name: "wishlink",
                    price: "₹2,37,000",
                    desc: "Total Affiliate Income"
                },
                {
                    img: assets.extrape,
                    logo: assets.ex,
                    name: "Extrape",
                    price: "₹10,898",
                    desc: "Total Affiliate Income"
                },
                {
                    img: assets.Earnpe,
                    logo: assets.earn,
                    name: "Earnpe",
                    price: "₹28,350",
                    desc: "Total Affiliate Income"
                },

            ],
            mission: {
                head: "My Mission",
                para: "I created this course to help everyday people students, working professionals, parents to build real income online, the honest way.",
                rocket_i: assets.rocket_i,
                rocket_bg: assets.rocket_launch
            }

        },
        students_say_video: {
            title: "Real Success Stories From People Just Like You",
            highlights: ["Success Stories"],
            p1: "Hear from Our Students: Turning Aspirations into Technological",
            p2: "Breakthroughs for Everyone.",
            videos: [
                { id: 1, title: 'Student Highlights: Their Journey with Us', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/vLlD6MxPGGM/hqdefault.jpg', youtubeId: 'vLlD6MxPGGM' },
                { id: 2, title: 'From Confused to Clear: Clarity Through Mentorship🤝', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/yjN8BcnCShM/hqdefault.jpg', youtubeId: 'yjN8BcnCShM' },
                { id: 3, title: 'No Placement Scams ❌ Value is Our Big Promise ❤', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/0byxBZjb7DA/hqdefault.jpg', youtubeId: '0byxBZjb7DA' },
                { id: 4, title: 'No IT Background? No Worry 🤍 | Real Wins from Non-IT Students ', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/olgqBQ1cNuk/hqdefault.jpg', youtubeId: 'olgqBQ1cNuk' },
                { id: 5, title: 'We’re Affordable 💎 But Never Cheap in Value 🤍', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/_AFxkykDCzo/hqdefault.jpg', youtubeId: '_AFxkykDCzo' },

            ],
        },
        passive_income: {
            head: "Are you ready to earn passive income?",
            highlights: ["passive", "income?"],
            card: {
                price: "₹ 8000",
                original_price: "₹ 10,000",
                name: "Affiliate Marketing course withSridhar",
                token_img: assets.token,
                time: assets.time,
                coupon_code: "FIRSTBUY100",
                discount_percent: "20%",
                expires_in: "5 days 10 hours 5 minutes"
            },
            what_you_get: {
                head: "What you'll get",
                tick_img: assets.verified,
                benefit: [
                    "Earn passive income every month",
                    "Obtain your completion certificate.",
                    "Enjoy lifetime access to all course resources.",
                    "Get ongoing support from your mentor",
                    "24*7 customer support service",
                    "Say goodbye to the 9 to 5 corporate job and late night works",
                    "Acquire valuable skills that will benefit you for life.",
                ]
            }
        },
        affiliate_review: [
            {
                price: "₹30,000",
                duration: "Affiliate Income/Month",
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                money_sym: assets.money_sym,
                name: 'Alex Johnson',
                box_ex: assets.box_ex,
            },
            {
                price: "₹5000",
                duration: "Affiliate Income/Month",
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                money_sym: assets.money_sym,
                name: 'Maria Smith',
                box_ex: assets.box_ex,
            },
            {
                price: "₹150",
                duration: "Affiliate Income/Month",
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                money_sym: assets.money_sym,
                name: 'David Lee',
                box_ex: assets.box_ex,
            },
            {
                price: "₹30,000",
                duration: "Affiliate Income/Month",
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                money_sym: assets.money_sym,
                name: 'Alex Johnson',
                box_ex: assets.box_ex,
            },
            {
                price: "₹5000",
                duration: "Affiliate Income/Month",
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                money_sym: assets.money_sym,
                name: 'Maria Smith',
                box_ex: assets.box_ex,
            },
            {
                price: "₹150",
                duration: "Affiliate Income/Month",
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                money_sym: assets.money_sym,
                name: 'David Lee',
                box_ex: assets.box_ex,
            },
        ],
        FAQ: [
            { question: "How can I join the 1-Year Program?", answer: "Click the 'Join Now' button, complete your payment, and you'll receive an email with all the program details, including access to videos, the app, website, and community links." },
            { question: "Can I ask questions?", answer: "Absolutely! You can ask your doubts anytime. Our top creators and mentors are here to support you and provide personalized career guidance" },
            { question: "Why are you charging only ₹700?", answer: "Great question! Similar programs in the market charge 20K to ₹1L with unrealistic promises of 100% job placement. We aim to make quality tech education accessible to everyone. For ₹700, you'll get: 24/7 course access on our app and website. Career guidance from experts. The best value you've ever experienced in tech learning" },
            { question: "Are these courses recorded?", answer: "Yes, all courses are recorded so you can watch them anytime, anywhere. Plus, you'll get 24/7 support and live career guidance to help you land your dream job." },
            { question: "Will I get a certificate?", answer: "Yes! Upon completion, you'll receive an industry-standard, Linkedin-shareable certificate for courses, hackathons, workshops, and tech meetups." },
        ],



    },
    ThreeDMax: {
        hero_section: {
            icon: {
                threed_icon: assets.threemax_icon,
                para: "Learn 3ds Max from Scratch",
            },
            para: "Unlock your creativity and dive into the thrilling world of 3D design with our easy to follow courses tailored for your success!",
            features: [
                {
                    i: assets.Headset,
                    para: "Lifetime support",
                },
                {
                    i: assets.ArrowClockwise,
                    para: "Get free course updates!",
                },
                {
                    i: assets.stud_icon,
                    para: "10K+ Happy students",
                },

            ]
        },
        motion_section: {
            para: "Master the fundamentals and use them in any 3D software you prefer.",
            software_motion: [
                assets.so6,
                assets.so2,
                assets.so4,
                assets.so3,
                assets.so1,
                assets.so7,
                assets.so5,
                assets.so6,
                assets.so2,
                assets.so4,
                assets.so3,
                assets.so1,
                assets.so7,
                assets.so5,
                assets.so6,
                assets.so2,
                assets.so4,
                assets.so3,
                assets.so1,
                assets.so7,
                assets.so5,

            ]
        },
        course_section: {
            p1: "Unlock your creative potential and master 3D design with our",
            p2: "beginner friendly course",
            path_way: [
                {
                    img: assets.co1,
                    title: "Beginner Friendly",
                    para: "No prior experience required. We provide all the training you need to succeed.",
                },
                {
                    img: assets.co2,
                    title: "Step by Step Guidance",
                    para: "Enjoy quick, engaging video lessons that are easy to grasp.",
                },
                {
                    img: assets.co3,
                    title: "Hands On Projects",
                    para: "Engage actively to solidify your understanding, rather than just watching.",
                },
                {
                    img: assets.co4,
                    title: "Lifetime Access",
                    para: "Enjoy lifetime access to the course, community, and exclusive webinars.",
                },
                {
                    img: assets.co5,
                    title: "Mentor Support",
                    para: "Get help and feedback anytime from mentors who guide you on your creative journey.",
                },
                {
                    img: assets.co6,
                    title: "Certificate",
                    para: "Earn certificates upon course completion to enhance your resume and career prospects.",
                },
            ]
        },
        mentor_section: {
            ment_img: assets.raghulan_ment,
            ment_detail: {
                name: "Raghulan Gowthaman",
                logo: assets.ins_ex_logo,
                domain: "(Digital creator, Founder, Entrepreneur)",
                course_detail: [
                    {
                        i: assets.star_outline,
                        para: "4.7 Ratings"
                    },
                    {
                        i: assets.stud_outline,
                        para: "1025 Students"
                    },
                    {
                        i: assets.book_outline,
                        para: " Course"
                    },
                ],
                social_media: [
                    { logo: assets.insta, name: 'Instagram', link_i: assets.link_icon, link: "https://www.instagram.com" },
                    { logo: assets.youtube, name: 'YouTube', link_i: assets.link_icon, link: "https://www.youtube.com" },
                ],
                desc1: "Steering VVCoz Pty Ltd as Director and CTO, my focus is on pioneering technological solutions, such as the VV and GU Chat Project, while ensuring daily collaboration with design and development teams. My hands-on approach aids in research and development initiatives and oversees international incorporation and trademark registration across multiple countries.",
                desc2: "As the Founder and CEO of Virtua Finance Pty Ltd, I am at the forefront of blockchain innovation, leading the development of VirtuaCoin and VirtuaSWAP products. Our mission is to enhance the virtual economy through multi-utility crypto tokens and a comprehensive native wallet app, driving the play-to-earn ecosystem and fostering community trading of tokens and NFTs. With a strategic vision, my role is pivotal in capital raising efforts, presenting our projects to venture capitalists and board members, and shaping the future of decentralized finance.",

            },
            ment_info: [
                {
                    head: "students trained",
                    num: "1000+",
                    i: assets.hat
                },
                {
                    head: "Followers on YouTube",
                    num: "172K +",
                    i: assets.per,

                },
                {
                    head: "Followers on Instagram",
                    num: "26.4K +",
                    i: assets.per
                },
                {
                    head: "Average reviews ",
                    num: "4.5",
                    i: assets.kid_stars
                },
            ],

            mission: {
                head: "My Mission",
                para: "My mission is to empower individuals to master 3ds Max, equipping them with innovative techniques and insights that propel their careers forward.",
                rocket_i: assets.rocket_i,
                rocket_bg: assets.rocket_launch
            }

        },
        students_say_video: {
            title: "Real Success Stories From People Just Like You",
            p1: "Hear from Our Students: Turning Aspirations into Technological",
            p2: "Breakthroughs for Everyone.",
            highlights: ["Success Stories"],
            videos: [
                { id: 1, title: 'Student Highlights: Their Journey with Us', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/vLlD6MxPGGM/hqdefault.jpg', youtubeId: 'vLlD6MxPGGM' },
                { id: 2, title: 'From Confused to Clear: Clarity Through Mentorship🤝', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/yjN8BcnCShM/hqdefault.jpg', youtubeId: 'yjN8BcnCShM' },
                { id: 3, title: 'No Placement Scams ❌ Value is Our Big Promise ❤', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/0byxBZjb7DA/hqdefault.jpg', youtubeId: '0byxBZjb7DA' },
                { id: 4, title: 'No IT Background? No Worry 🤍 | Real Wins from Non-IT Students ', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/olgqBQ1cNuk/hqdefault.jpg', youtubeId: 'olgqBQ1cNuk' },
                { id: 5, title: 'We’re Affordable 💎 But Never Cheap in Value 🤍', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/_AFxkykDCzo/hqdefault.jpg', youtubeId: '_AFxkykDCzo' },

            ],
        },
        course_review: [
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Alex Johnson',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Maria Smith',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'David Lee',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Alex Johnson',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Maria Smith',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'David Lee',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Alex Johnson',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Maria Smith',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'David Lee',
                box_ex: assets.box_ex,
            },


        ],
        passive_income: {
            head: "Ready to dive into the 3D universe?",
            highlights: ["Ready", "3D", "universe"],
            p1: "Get ready to explore the vast 3D universe! Unleash your creativity and start your",
            p2: "adventure. Don’t forget to use the coupon before it expires!",
            card: {
                price: "₹ 8000",
                original_price: "₹ 10,000",
                name: "Affiliate Marketing course withSridhar",
                token_img: assets.token,
                time: assets.time,
                coupon_code: "FIRSTBUY100",
                discount_percent: "20%",
                expires_in: "5 days 10 hours 5 minutes"
            },
            what_you_get: {
                head: "What you'll get",
                tick_img: assets.verified,
                benefit: [
                    "Earn passive income every month",
                    "Obtain your completion certificate.",
                    "Enjoy lifetime access to all course resources.",
                    "Get ongoing support from your mentor",
                    "24*7 customer support service",
                    "Say goodbye to the 9 to 5 corporate job and late night works",
                    "Acquire valuable skills that will benefit you for life.",
                ]
            }
        },
        FAQ: [
            { question: "How can I join the 1-Year Program?", answer: "Click the 'Join Now' button, complete your payment, and you'll receive an email with all the program details, including access to videos, the app, website, and community links." },
            { question: "Can I ask questions?", answer: "Absolutely! You can ask your doubts anytime. Our top creators and mentors are here to support you and provide personalized career guidance" },
            { question: "Why are you charging only ₹700?", answer: "Great question! Similar programs in the market charge 20K to ₹1L with unrealistic promises of 100% job placement. We aim to make quality tech education accessible to everyone. For ₹700, you'll get: 24/7 course access on our app and website. Career guidance from experts. The best value you've ever experienced in tech learning" },
            { question: "Are these courses recorded?", answer: "Yes, all courses are recorded so you can watch them anytime, anywhere. Plus, you'll get 24/7 support and live career guidance to help you land your dream job." },
            { question: "Will I get a certificate?", answer: "Yes! Upon completion, you'll receive an industry-standard, Linkedin-shareable certificate for courses, hackathons, workshops, and tech meetups." },
        ],
    },
    Amazon_page: {
        feeling_stuck: {
            head: "Feeling Stuck? These Are the Common Problems Most Sellers Face",
            highlights: ["Feeling", "Stuck?"],
            p1: "Many sellers go through the same. Once you know the real",
            p2: "problems, it’s easier to fix and grow fast.",
            problems: [
                "Spending too much on ads, but sales are not improving",
                "Product is not showing up when people search on Amazon",
                "Sales are very slow, even after many weeks or months",
                "Don't know the right price! Too high leads to no sales; Too low leads to no profit.",
                "People are seeing your product, but not buying",
                "Competitors are winning with better reviews and rankings",
                "Not sure how to pick the right product or category to sell",
                "Profit is low because of high fees, ads, and pricing issues",
                "Not sure what is working and what is simply wasting time",
            ]
        },
        works: {
            work_desc: {
                head: "Here's How you Grow Faster with Amazon Selling Mastery Course",
                highlights: ["Grow", "Faster"],
                p1: "From choosing the right product to fixing ad performance, this step by step system is ",
                p2: "designed to help you overcome every major challenge sellers face on Amazon."
            },
            work_steps: [
                {
                    head: "Find Winning Products With Confidence",
                    para: "Stop guessing what to sell. Learn proven methods to pick products that actually sell without high risk or guesswork.",
                    img: assets.as1
                },
                {
                    head: "Fix Your Amazon Ads for Better ROI",
                    para: "We'll teach you how to stop wasting money and start running ads that convert even with a small budget. to get started faster.",
                    img: assets.as2
                },
                {
                    head: "Master Smart Pricing Strategies",
                    para: "Avoid pricing mistakes. Learn how to price your products to attract buyers and stay profitable.",
                    img: assets.as3
                },
                {
                    head: "Improve Your Product Visibility and Conversion",
                    para: "Learn how to optimize your listings, rank higher in search, and turn more views into real sales.",
                    img: assets.as4
                },
                {
                    head: "Step by Step Launch & Scaling Framework",
                    para: "Get a clear system from launch to scale no fluff, no confusion. Know exactly what to do next.",
                    img: assets.as5
                },
                {
                    head: "Track What's Working (and  What's  Not)",
                    para: "We simplify analytics so you always know what's growing your sales and what's just draining your time.",
                    img: assets.as6
                },
            ]
        },
        mentor_section: {
            ment_img: assets.raghulan_ment,
            ment_detail: {
                name: "Raghulan Gowthaman",
                logo: assets.ins_ex_logo,
                domain: "(Digital creator, Founder, Entrepreneur)",
                course_detail: [
                    {
                        i: assets.star_outline,
                        para: "4.7 Ratings"
                    },
                    {
                        i: assets.stud_outline,
                        para: "1025 Students"
                    },
                    {
                        i: assets.book_outline,
                        para: " Course"
                    },
                ],
                social_media: [
                    { logo: assets.insta, name: 'Instagram', link_i: assets.link_icon, link: "https://www.instagram.com" },
                    { logo: assets.youtube, name: 'YouTube', link_i: assets.link_icon, link: "https://www.youtube.com" },
                ],
                desc1: "Steering VVCoz Pty Ltd as Director and CTO, my focus is on pioneering technological solutions, such as the VV and GU Chat Project, while ensuring daily collaboration with design and development teams. My hands-on approach aids in research and development initiatives and oversees international incorporation and trademark registration across multiple countries.",
                desc2: "As the Founder and CEO of Virtua Finance Pty Ltd, I am at the forefront of blockchain innovation, leading the development of VirtuaCoin and VirtuaSWAP products. Our mission is to enhance the virtual economy through multi-utility crypto tokens and a comprehensive native wallet app, driving the play-to-earn ecosystem and fostering community trading of tokens and NFTs. With a strategic vision, my role is pivotal in capital raising efforts, presenting our projects to venture capitalists and board members, and shaping the future of decentralized finance.",

            },
            ment_info: [
                {
                    head: "students trained",
                    num: "1000+",
                    i: assets.hat
                },
                {
                    head: "Followers on YouTube",
                    num: "172K +",
                    i: assets.per,

                },
                {
                    head: "Followers on Instagram",
                    num: "26.4K +",
                    i: assets.per
                },
                {
                    head: "Average reviews ",
                    num: "4.5",
                    i: assets.kid_stars
                },
            ],

            mission: {
                head: "My Mission",
                para: "My mission is to empower individuals to master 3ds Max, equipping them with innovative techniques and insights that propel their careers forward.",
                rocket_i: assets.rocket_i,
                rocket_bg: assets.rocket_launch
            }

        },
        students_say_video: {
            title: "Real Success Stories From People Just Like You",
            highlights: ["Success Stories"],
            p1: "Hear from Our Students: Turning Aspirations into Technological",
            p2: "Breakthroughs for Everyone.",
            videos: [
                { id: 1, title: 'Student Highlights: Their Journey with Us', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/vLlD6MxPGGM/hqdefault.jpg', youtubeId: 'vLlD6MxPGGM' },
                { id: 2, title: 'From Confused to Clear: Clarity Through Mentorship🤝', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/yjN8BcnCShM/hqdefault.jpg', youtubeId: 'yjN8BcnCShM' },
                { id: 3, title: 'No Placement Scams ❌ Value is Our Big Promise ❤', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/0byxBZjb7DA/hqdefault.jpg', youtubeId: '0byxBZjb7DA' },
                { id: 4, title: 'No IT Background? No Worry 🤍 | Real Wins from Non-IT Students ', subtitle: 'Student, Degree', thumbnail: 'https://img.youtube.com/vi/olgqBQ1cNuk/hqdefault.jpg', youtubeId: 'olgqBQ1cNuk' },
                { id: 5, title: 'We’re Affordable 💎 But Never Cheap in Value 🤍', subtitle: 'Daniel Dong, Java Developer', thumbnail: 'https://img.youtube.com/vi/_AFxkykDCzo/hqdefault.jpg', youtubeId: '_AFxkykDCzo' },

            ],
        },
        course_review: [
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Alex Johnson',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Maria Smith',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'David Lee',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Alex Johnson',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Maria Smith',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'David Lee',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Alex Johnson',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'Maria Smith',
                box_ex: assets.box_ex,
            },
            {
                review: "These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way. These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.These aren’t influencers. They’re students, parents, full-time workers just like you who decided to try affiliate marketing the right way.",
                name: 'David Lee',
                box_ex: assets.box_ex,
            },
        ],
        passive_income: {
            head: "Sellers Trust This System to Get Real Results",
            highlights: ["Sellers", "Trust"],
            p1: "Join hundreds of new and experienced sellers who’ve used this step by step course to fix their ads, price their",
            p2: "products smartly, and scale their Amazon business with confidence.",
            card: {
                price: "₹ 8000",
                original_price: "₹ 10,000",
                name: "Affiliate Marketing course withSridhar",
                token_img: assets.token,
                time: assets.time,
                coupon_code: "FIRSTBUY100",
                discount_percent: "20%",
                expires_in: "5 days 10 hours 5 minutes"
            },
            what_you_get: {
                head: "What you'll get",
                tick_img: assets.verified,
                benefit: [
                    "Earn passive income every month",
                    "Obtain your completion certificate.",
                    "Enjoy lifetime access to all course resources.",
                    "Get ongoing support from your mentor",
                    "24*7 customer support service",
                    "Say goodbye to the 9 to 5 corporate job and late night works",
                    "Acquire valuable skills that will benefit you for life.",
                ]
            }
        },
        FAQ: [
            { question: "How can I join the 1-Year Program?", answer: "Click the 'Join Now' button, complete your payment, and you'll receive an email with all the program details, including access to videos, the app, website, and community links." },
            { question: "Can I ask questions?", answer: "Absolutely! You can ask your doubts anytime. Our top creators and mentors are here to support you and provide personalized career guidance" },
            { question: "Why are you charging only ₹700?", answer: "Great question! Similar programs in the market charge 20K to ₹1L with unrealistic promises of 100% job placement. We aim to make quality tech education accessible to everyone. For ₹700, you'll get: 24/7 course access on our app and website. Career guidance from experts. The best value you've ever experienced in tech learning" },
            { question: "Are these courses recorded?", answer: "Yes, all courses are recorded so you can watch them anytime, anywhere. Plus, you'll get 24/7 support and live career guidance to help you land your dream job." },
            { question: "Will I get a certificate?", answer: "Yes! Upon completion, you'll receive an industry-standard, Linkedin-shareable certificate for courses, hackathons, workshops, and tech meetups." },
        ],
        lessons_comp: {
            head:"What You'll Learn Inside the Course",
            highlights:["Learn"],
            p1:"This isn’t just theory. It’s a full roadmap to build and grow your",
            p2:"affiliate income from scratch.",
            lessons: [
                {
                    title: "How to Master Amazon Selling: Your Ultimate Course Guide",
                    preview: true,
                    videoId: "dQw4w9WgXcQ", // Replace with actual video ID
                },
                {
                    title: "What to Look for When Selecting Profitable Products on Amazon",
                    preview: true,
                    videoId: "ysz5S6PUM-U",
                },
                {
                    title: "How to Set Up Your Amazon Seller Account Like a Pro",
                    preview: false,
                    videoId: "abc123xyz",
                },
                {
                    title: "Why Creating Product Listings That Convert is Essential for Success",
                    preview: false,
                    videoId: "def456ghi",
                },
                {
                    title: "How to Launch Your Product and Drive Early Sales Effectively",
                    preview: false,
                    videoId: "ghi789jkl",
                },
                {
                    title: "Mastering Amazon PPC: How to Run Campaigns Like a Pro",
                    preview: false,
                    videoId: "mno123pqr",
                },
                {
                    title: "How to Manage Your Inventory and Orders Efficiently",
                    preview: false,
                    videoId: "stu456vwx",
                },
                {
                    title: "Building Your Brand: How to Use A+ Content and Storefronts",
                    preview: false,
                    videoId: "yza789bcd",
                },
                {
                    title: "How to Scale Your Amazon Business for Maximum Growth",
                    preview: false,
                    videoId: "efg987hij",
                },
            ],
        }
    }
}
