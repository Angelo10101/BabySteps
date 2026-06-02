export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  body: string;
};

export const news: NewsArticle[] = [
  {
    slug: "national-puzzle-day",
    title: "National Puzzle Day",
    date: "1/28/2025",
    excerpt: "Unlock learning through puzzles: The educational benefits.",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=70",
    body: "Puzzles are a fantastic tool for developing problem-solving skills, hand-eye coordination and patience in young children. At Baby Steps we incorporate puzzles into daily learning to nurture cognitive growth in a playful way.",
  },
  {
    slug: "self-portrait-fine-motor",
    title: "Self-Portrait Drawing and Fine Motor Development",
    date: "8/11/2025",
    excerpt: "How drawing themselves helps children grow.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=70",
    body: "Self-portrait drawing supports fine motor development, self-awareness and creativity. Discover how our teachers guide little artists through this meaningful activity each term.",
  },
  {
    slug: "understanding-childrens-behaviour",
    title: "Understanding Children's Behaviour",
    date: "9/3/2025",
    excerpt: "Behaviour is communication — learn to listen.",
    image: "https://images.unsplash.com/photo-1602030638412-bb8dcc0bc8b0?w=800&q=70",
    body: "Every behaviour tells a story. Our team shares practical tips for parents on how to interpret and respond to your child's emotions with empathy and consistency.",
  },
  {
    slug: "storytelling-early-childhood",
    title: "Power of Storytelling in Early Childhood Education",
    date: "10/17/2025",
    excerpt: "Why a good story is a powerful teacher.",
    image: "https://images.unsplash.com/photo-1512253022256-19f5a8a0d7d3?w=800&q=70",
    body: "Storytelling builds vocabulary, imagination and emotional intelligence. Read about the rituals we use to bring stories alive in every classroom.",
  },
  {
    slug: "importance-early-childhood-development",
    title: "The Importance of Early Childhood Development",
    date: "10/24/2025",
    excerpt: "The first years lay the foundation for life.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&q=70",
    body: "Research consistently shows that quality early childhood experiences shape lifelong outcomes. Learn why investing in these years matters so deeply.",
  },
  {
    slug: "importance-of-music",
    title: "The Importance of Music in Early Childhood Development",
    date: "10/31/2025",
    excerpt: "Music shapes growing minds.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=70",
    body: "From rhythm games to sing-along sessions, music supports memory, language and joy in young learners. See how it weaves through our daily routines.",
  },
  {
    slug: "2026-prayer",
    title: "2026 Prayer",
    date: "1/12/2026",
    excerpt: "A prayer for the year ahead.",
    image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=800&q=70",
    body: "As we begin a new year, our community shares hopes and intentions for our children, families and educators. Read the full prayer here.",
  },
  {
    slug: "raising-children-switched-on-world",
    title: "Raising Children in a World That Never Switches Off",
    date: "3/9/2026",
    excerpt: "Helping families find balance with screens.",
    image: "https://images.unsplash.com/photo-1503944168849-8bf86875d422?w=800&q=70",
    body: "Modern life is loud and constant. Our gentle approach helps families create calm, screen-balanced homes that support healthy development.",
  },
];
