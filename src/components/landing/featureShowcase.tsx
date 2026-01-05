import Image from 'next/image';
import { Button } from '../ui/button';
import Link from 'next/link';

export const FeatureShowcase = () => {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      ),
      title: "Atomic Draft Safety",
      description: "Every keystroke is saved locally and synced. Never worry about losing work again, even offline.",
    },
    {
      icon: (
        <svg className="w-8 h-8 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
      ),
      title: "Intuitive Task Management",
      description: "Organize your day with flexible task lists, deadlines, and smart reminders.",
    },
    {
      icon: (
        <svg className="w-8 h-8 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M17 16l-4-4-4 4"></path></svg>
      ),
      title: "Rich Note Taking",
      description: "Capture ideas with a powerful editor, supporting rich text, images, and code snippets.",
    },
    {
      icon: (
        <svg className="w-8 h-8 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V5m0 10v3m0-8a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6z"></path></svg>
      ),
      title: "Secure Authentication",
      description: "Your data is protected with robust authentication protocols, keeping your information private.",
    },
  ];

  return (
    <section id="features" className="py-24 md:py-32 bg-neutral-50 dark:bg-neutral-900">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-neutral-900 dark:text-neutral-50 mb-16">
          Designed for Your Peace of Mind
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white dark:bg-neutral-800 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center"
            >
              <div className="p-4 rounded-full bg-accent-100 dark:bg-accent-900 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-3">
                {feature.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Example of a larger feature highlight with image */}
        <div className="mt-24 bg-gradient-to-r from-accent-50 to-accent-100 dark:from-neutral-800 dark:to-neutral-900 p-8 rounded-xl flex flex-col lg:flex-row items-center gap-12 shadow-inner">
          <div className="lg:w-1/2">
            <h3 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
              Never Lose a Thought, Even Offline.
            </h3>
            <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-6">
              Our unique atomic-level draft saving ensures that every character you type
              is instantly stored, even if your internet connection drops or your browser crashes.
              When you're back online, everything syncs seamlessly.
            </p>
            <Button asChild>
              <Link href="/signup">Experience Real-time Sync</Link>
            </Button>
          </div>
          <div className="lg:w-1/2 relative h-64 md:h-80 w-full rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/feature-draft-safety.png" // Placeholder image for draft safety
              alt="Real-time draft saving demonstration"
              layout="fill"
              objectFit="cover"
              className="absolute inset-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};