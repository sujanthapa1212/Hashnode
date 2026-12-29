
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./Models/userSchema");
const Post = require("./Models/postSchema");
const Tag = require("./Models/tagSchema");

const slugify = (text) =>
    text.toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

const categories = [
    {
        name: "Technology",
        tags: ["technology", "innovation", "software", "tech-trends"],
        titles: [
            "The Future of Artificial Intelligence",
            "How Cloud Computing Is Changing Business",
            "Understanding Blockchain Technology",
            "The Rise of Edge Computing",
            "Cybersecurity Trends Every Business Should Know",
            "How Big Data Helps Companies Make Decisions",
            "The Future of Smart Devices",
            "Understanding Internet of Things",
            "How Automation Changes Modern Industries",
            "The Evolution of Digital Technology"
        ]
    },
    {
        name: "Design",
        tags: ["design", "ui-ux", "graphic-design", "creativity"],
        titles: [
            "Principles of Modern UI Design",
            "Why User Experience Matters",
            "Understanding Color Theory in Design",
            "Typography Rules Every Designer Should Know",
            "Minimalism in Modern Web Design",
            "How to Build Better Design Systems",
            "The Psychology of Website Layouts",
            "Creating Accessible Digital Products",
            "The Future of Graphic Design",
            "How Good Branding Builds Trust"
        ]
    },
    {
        name: "Business",
        tags: ["business", "entrepreneurship", "management", "strategy"],
        titles: [
            "How to Start a Business From Scratch",
            "Understanding Business Models",
            "How Successful Companies Build Strategies",
            "Why Customer Relationships Matter",
            "The Fundamentals of Business Management",
            "How to Build a Strong Business Network",
            "Understanding Market Research",
            "How Small Businesses Compete With Big Brands",
            "The Importance of Business Planning",
            "How to Build a Sustainable Business"
        ]
    },
    {
        name: "Marketing",
        tags: ["marketing", "seo", "branding", "social-media"],
        titles: [
            "Introduction to Digital Marketing",
            "How SEO Helps Businesses Grow",
            "Building a Strong Social Media Strategy",
            "Understanding Content Marketing",
            "How Email Marketing Builds Relationships",
            "The Psychology Behind Successful Advertising",
            "How to Create a Marketing Funnel",
            "Personal Branding in the Digital Age",
            "Understanding Customer Acquisition",
            "How Businesses Use Data-Driven Marketing"
        ]
    },
    {
        name: "Finance",
        tags: ["finance", "money", "investing", "financial-literacy"],
        titles: [
            "Understanding Personal Finance",
            "How to Create a Monthly Budget",
            "The Importance of Emergency Funds",
            "Understanding Compound Interest",
            "How Businesses Manage Cash Flow",
            "Financial Planning for Young Professionals",
            "Understanding Assets and Liabilities",
            "How to Build Better Money Habits",
            "Introduction to Financial Literacy",
            "Why Saving Is Important for the Future"
        ]
    },
    {
        name: "Startups",
        tags: ["startups", "saas", "founders", "product-development"],
        titles: [
            "How to Validate a Startup Idea",
            "Building Your First SaaS Product",
            "Understanding Product Market Fit",
            "How Startups Find Their First Customers",
            "The Lean Startup Method Explained",
            "Building an MVP With Limited Resources",
            "Common Mistakes First-Time Founders Make",
            "How to Scale a Startup",
            "Understanding Subscription Business Models",
            "Why Customer Feedback Matters for Startups"
        ]
    },
    {
        name: "Freelancing",
        tags: ["freelancing", "remote-work", "clients", "career"],
        titles: [
            "How to Start Your Freelancing Career",
            "Finding Your First Freelance Client",
            "How to Price Your Freelance Services",
            "Building a Professional Portfolio",
            "How to Communicate With Clients",
            "Negotiation Skills for Freelancers",
            "Managing Multiple Freelance Projects",
            "Building Long-Term Client Relationships",
            "How to Deliver Better Client Experiences",
            "The Future of Remote Work"
        ]
    },
    {
        name: "Productivity",
        tags: ["productivity", "time-management", "habits", "learning"],
        titles: [
            "How to Build Consistent Daily Habits",
            "The Art of Effective Time Management",
            "How Deep Work Improves Productivity",
            "Building a Better Morning Routine",
            "How to Avoid Digital Distractions",
            "The Importance of Continuous Learning",
            "How to Set Meaningful Goals",
            "Understanding the Power of Focus",
            "How to Organize Your Daily Tasks",
            "Why Consistency Beats Motivation"
        ]
    },
    {
        name: "Science",
        tags: ["science", "space", "research", "environment"],
        titles: [
            "Understanding the Expanding Universe",
            "How Renewable Energy Works",
            "The Science Behind Climate Change",
            "Exploring the Future of Space Travel",
            "How Scientific Research Changes Society",
            "Understanding Quantum Computing",
            "The Importance of Ocean Conservation",
            "How Human Brains Process Information",
            "The Future of Medical Technology",
            "Exploring the World of Robotics"
        ]
    },
    {
        name: "Lifestyle",
        tags: ["lifestyle", "health", "creativity", "personal-growth"],
        titles: [
            "Building a Balanced Digital Lifestyle",
            "Why Creative Thinking Matters",
            "How Reading Improves Your Perspective",
            "The Importance of Work-Life Balance",
            "Developing a Growth Mindset",
            "How Travel Changes Your Perspective",
            "Simple Ways to Improve Daily Life",
            "The Value of Learning New Skills",
            "How Creativity Improves Problem Solving",
            "Building Confidence Through Small Wins"
        ]
    }
];

const contentTemplates = [
    (title, category) => `
# ${title}

${title} is an important subject in the world of ${category.name.toLowerCase()}.

Understanding its fundamentals helps individuals and organizations make better decisions.

## Why It Matters

The modern world is changing rapidly. Knowledge, adaptability, and continuous improvement are essential.

Here are some important areas to consider:

- Understand the fundamentals before applying advanced techniques.
- Research current trends and industry developments.
- Focus on practical implementation.
- Learn from real-world examples.
- Continuously evaluate your progress.

## Practical Applications

Start with small experiments, identify challenges, and improve your approach using feedback.

## Common Challenges

People often struggle with consistency, planning, and understanding the bigger picture. A structured approach can help overcome these challenges.

## Conclusion

Success comes from understanding the fundamentals and applying knowledge consistently.
`,

    (title, category) => `
# ${title}

In today's world, ${category.name.toLowerCase()} plays an important role in personal and professional development.

## Getting Started

Before taking action, understand the problem you want to solve and the audience you want to serve.

## Key Principles

1. Research the subject carefully.
2. Identify opportunities for improvement.
3. Build a practical strategy.
4. Measure your results.
5. Learn and adapt continuously.

## Real-World Perspective

Successful approaches are usually built through experimentation, observation, and continuous learning.

## Final Thoughts

Developing a strong foundation is the first step toward long-term progress.
`
];

async function seedPosts() {
    try {
        await mongoose.connect(process.env.DATASOURCE_URL);
        console.log("Database connected!");

        const author = await User.findOne().select("_id");

        if (!author) {
            throw new Error("No user found. Register a user first.");
        }

        const posts = [];

        for (const category of categories) {
            // Create or reuse category tags
            const categoryTags = await Promise.all(
                category.tags.map(async (name) => {
                    const slug = slugify(name);

                    return Tag.findOneAndUpdate(
                        { slug },
                        {
                            $setOnInsert: { name, slug }
                        },
                        {
                            upsert: true,
                            new: true
                        }
                    );
                })
            );

            for (let i = 0; i < category.titles.length; i++) {
                const title = category.titles[i];
                const slug = `seed-${slugify(title)}`;

                const content = contentTemplates[i % 2](
                    title,
                    category
                );

                const excerpt = `${title}. Explore its fundamentals, practical applications, challenges, and important insights.`;

                // Assign 2 tags to each post
                const assignedTags = [
                    categoryTags[i % categoryTags.length],
                    categoryTags[(i + 1) % categoryTags.length]
                ];

                posts.push({
                    title,
                    slug,
                    content,
                    excerpt,
                    status: "published",
                    author: author._id,
                    tags: [...new Set(
                        assignedTags.map(tag => tag._id.toString())
                    )].map(id => new mongoose.Types.ObjectId(id))
                });
            }
        }

        // Remove only previously generated seed posts
        await Post.deleteMany({
            slug: /^seed-/
        });

        await Post.insertMany(posts);

        console.log(`Successfully seeded ${posts.length} posts!`);
        console.log(`Categories: ${categories.length}`);
        console.log(
            `Tags: ${categories.reduce(
                (total, category) => total + category.tags.length, 0
            )}`
        );

    } catch (error) {
        console.error("Seeding failed:", error);
    } finally {
        await mongoose.disconnect();
    }
}

seedPosts();
