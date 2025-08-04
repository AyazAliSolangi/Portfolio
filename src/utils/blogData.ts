// Interface for blog post data
export interface BlogPost {
          title: string;
          link: string;
          pubDate: string; // ISO date (e.g., '2025-05-01T12:00:00Z')
          thumbnail?: string; // Optional image URL
          description: string;
          tags: string[];
          readingTime: number; // Estimated minutes
          featured?: boolean; // Optional featured flag
        }
        
        // Manual blog posts (add/edit/remove posts here)
        export const blogPosts: BlogPost[] = [
          {
            title: 'The Breath Behind Our AI-Powered World',
            link: 'https://nrjunejo.medium.com/the-breath-behind-our-ai-powered-world-8156c3f0cb4e',
            pubDate: '2024-12-11T08:21:01Z',
            thumbnail: 'https://cdn-images-1.medium.com/max/300/0*w3OAqzEW4qr2peHB',
            description: 'Examines AI’s environmental and health impacts, highlighting 2024 data on energy consumption and emerging green computing solutions.',
            tags: ['artificial-intelligence', 'ai-in-healthcare', 'healthcare', 'future'],
            readingTime: 6,
            featured: true,
          },
          {
            title: 'How To Write With AI Without Sounding Like AI — ChatGPT Canvas',
            link: 'https://nrjunejo.medium.com/how-to-write-with-ai-without-sounding-like-ai-chatgpt-canvas-be0aa09c54f0',
            pubDate: '2024-10-19T08:49:18Z',
            thumbnail: '',
            description: 'Guides writers on using ChatGPT to enhance writing while maintaining authenticity by refining AI outputs and injecting personality.',
            tags: ['generative-ai-tools', 'chatgpt', 'ai-writing', 'generative-ai'],
            readingTime: 4,
          },
          {
            title: 'Is AI Really Replacing Jobs or Just Evolving Them?',
            link: 'https://nrjunejo.medium.com/is-ai-really-replacing-jobs-or-just-evolving-them-c29391a84311',
            pubDate: '2024-10-05T08:14:44Z',
            thumbnail: 'https://cdn-images-1.medium.com/max/810/0*9hlorA9fPdfObJ30.jpg',
            description: 'Explores AI’s impact on employment, arguing it augments jobs and creates new roles, with tips for thriving in an AI-driven market.',
            tags: ['ai-impact', 'future-jobs', 'workforce-shift', 'automation', 'job-disruption'],
            readingTime: 7,
          },
          {
            title: 'The Algorithm That Knows You Better Than You Know Yourself',
            link: 'https://nrjunejo.medium.com/the-algorithm-that-knows-you-better-than-you-know-yourself-905f8e0ad60a',
            pubDate: '2024-10-03T16:49:00Z',
            thumbnail: 'https://cdn-images-1.medium.com/max/1024/1*ElE7H9J2Fd5A5e6JQ02iow.jpeg',
            description: 'Discusses how predictive algorithms use data to anticipate behavior, weighing benefits like personalization against ethical risks.',
            tags: ['algorithms', 'algorithms-and-data', 'behavior', 'predictive-analytics'],
            readingTime: 5,
          },
          {
            title: 'The Rise of Big Data Analytics in Business Decision-Making',
            link: 'https://nrjunejo.medium.com/the-rise-of-big-data-analytics-in-business-decision-making-a2c224bfff22',
            pubDate: '2024-10-10T13:33:49Z',
            thumbnail: '',
            description: 'Highlights how big data analytics enables data-driven business decisions, with insights on predictive models and future trends.',
            tags: ['big-data', 'analytics'],
            readingTime: 4,
          },
        ];