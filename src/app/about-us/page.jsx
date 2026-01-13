import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import {
    AcademicCapIcon,
    CheckCircleIcon,
    HandRaisedIcon,
    RocketLaunchIcon,
    SparklesIcon,
    SunIcon,
    UserGroupIcon,
} from '@heroicons/react/20/solid'
export default function Home() {
    const storyData = [
        {
            id: 1,
            title: "Innovation in Motion",
            description: "Nike's cutting-edge tech reshaping athlete performance.",
            image: "https://media.about.nike.com/img/1b78c6dd-68c0-440c-90af-abe1ab6fc61c/im12880-41873.jpg?m=eyJlZGl0cyI6eyJqcGVnIjp7InF1YWxpdHkiOjEwMH0sIndlYnAiOnsicXVhbGl0eSI6MTAwfSwiZXh0cmFjdCI6eyJsZWZ0IjowLCJ0b3AiOjM1Miwid2lkdGgiOjEwMDAsImhlaWdodCI6NjY2fSwicmVzaXplIjp7IndpZHRoIjoxMDgwfX19&s=ff5bdb842c686384203156144619e7d98c9aa8e2f3996cf2c41d084bbb71f952"
        },
        {
            id: 2,
            title: "Sustainability First",
            description: "Explore how Nike is redefining eco-friendly fashion.",
            image: "https://media.about.nike.com/img/bed621dc-1923-4722-9bce-758c47adbcb6/nike-after-dark-tour-reimagined-race-medal-1.jpeg?m=eyJlZGl0cyI6eyJqcGVnIjp7InF1YWxpdHkiOjEwMH0sIndlYnAiOnsicXVhbGl0eSI6MTAwfSwiZXh0cmFjdCI6eyJsZWZ0Ijo0MTIsInRvcCI6MCwid2lkdGgiOjI2MjAsImhlaWdodCI6MTc0Nn0sInJlc2l6ZSI6eyJ3aWR0aCI6NjQwfX19&s=be2e85c74cd82ea65eeca3e8a0fb5c669ff1ea0cfe0eb6f6de384d9b2fb162b0"
        },
        {
            id: 3,
            title: "Community Driven",
            description: "Stories from athletes and fans shaping Nike's legacy.",
            image: "https://media.about.nike.com/img/90689330-c9ba-4863-83d8-2a55cb009189/bowerman-at-eugene-lab-circa-1980-37016.jpg?m=eyJlZGl0cyI6eyJqcGVnIjp7InF1YWxpdHkiOjEwMH0sIndlYnAiOnsicXVhbGl0eSI6MTAwfSwiZXh0cmFjdCI6eyJsZWZ0IjowLCJ0b3AiOjQ0LCJ3aWR0aCI6MjA4NiwiaGVpZ2h0IjoxMzkzfSwicmVzaXplIjp7IndpZHRoIjoxMDgwfX19&s=1981d75239f1030a29f6fdfa42b3038d2911bfdb36d5ee170cf8f81abac25396"
        }
    ];
    const stats = [
        { label: 'Launched in', value: '2015' },
        { label: 'Shoes sold', value: '1M+' },
        { label: 'Happy customers', value: '500k+' },
        { label: 'Brands available', value: '150+' },
    ]

    const values = [
        {
            name: 'Style meets comfort.',
            description: 'Our shoes are designed to keep you stylish without sacrificing comfort, whether on the go or on the runway.',
            icon: RocketLaunchIcon,
        },
        {
            name: 'Built to last.',
            description: 'We only sell shoes made with premium materials to ensure durability and long-term value.',
            icon: HandRaisedIcon,
        },
        {
            name: 'Customer-first.',
            description: 'From support to returns, our priority is making sure every step of your shopping experience feels effortless.',
            icon: UserGroupIcon,
        },
        {
            name: 'Always innovating.',
            description: 'We’re constantly sourcing and creating new designs that keep you ahead of the trend.',
            icon: AcademicCapIcon,
        },
        {
            name: 'Community matters.',
            description: 'We collaborate with designers and brands that share our passion for creativity and quality.',
            icon: SparklesIcon,
        },
        {
            name: 'Celebrate individuality.',
            description: 'Whether you’re bold or classic, we’ve got the perfect pair for your unique style.',
            icon: SunIcon,
        },
    ]

    const team = [
        {
            name: 'Thanh Phong',
            role: 'Founder / Creative Director',
            imageUrl:
                'https://scontent.fdad3-4.fna.fbcdn.net/v/t1.6435-9/87058370_504405150475520_6326331662724497408_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeEL5Kw6N9ejcLwwFIQ5mHDlByYkwRgaRpsHJiTBGBpGm79HZsFIBn5lfYDcLyuiuJXf5nsjZc3Wy1M0nocka_Os&_nc_ohc=JsTima5qFD0Q7kNvwFlDFlu&_nc_oc=AdnR7zUA00MLmhEkZRwrqQLPFj0nozaBQh8O49cqaE21dxj7IVEUtpX2qDAWhbmo4YArokSTteuRo30D6UGjs0Mp&_nc_zt=23&_nc_ht=scontent.fdad3-4.fna&_nc_gid=TXZ3U_4twU0NhsoT3cE_gg&oh=00_AfFAhUdjxd3suhTQCK71nEm4biD2xLt0CO922Sack6uoRw&oe=6825FA8C',
            location: 'Da Nang, Vietnam',
        },
        // Add more team members as needed
    ]

    const benefits = [
        'Exclusive member discounts',
        'Free shipping & returns',
        'New arrivals every week',
        'Early access to limited drops',
        'Loyalty reward program',
        'Friendly 24/7 support',
    ]

    return (
        <div className="min-h-screen bg-black text-white">

            <main>
                <section className="container mx-auto px-4 pt-20 pb-40">
                    <h1 className="text-[10rem] md:text-[15rem] font-bold leading-none tracking-tighter">WE</h1>
                    <h1 className="text-[10rem] md:text-[15rem] font-bold leading-none tracking-tighter">SERVE</h1>
                    <h1 className="text-[10rem] md:text-[15rem] font-bold leading-none tracking-tighter">EVERYONE*</h1>
                </section>

                <section className="container mx-auto px-4 py-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="aspect-video bg-gray-900 rounded-lg">
                            <img src="https://media.about.nike.com/img/ab933438-003a-4583-9bc8-fb6632fea52e/09-2024-byt-pb-nike-14-135.jpg?m=eyJlZGl0cyI6eyJqcGVnIjp7InF1YWxpdHkiOjEwMH0sIndlYnAiOnsicXVhbGl0eSI6MTAwfSwiZXh0cmFjdCI6eyJsZWZ0IjowLCJ0b3AiOjAsIndpZHRoIjozMjAwLCJoZWlnaHQiOjE4MDB9LCJyZXNpemUiOnsid2lkdGgiOjIwNDh9fX0%3D&s=21227fecd676776df38ba828212e50caeac156974b3ca8c82e1ae747b73e791e" />
                        </div>
                        <div className="flex flex-col justify-end">
                            <div className="mb-4">
                                <span className="text-gray-400 text-sm uppercase tracking-wider">Featured Story</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                                From Race Day to Every Day: How Nike
                            </h2>
                        </div>
                    </div>
                </section>

                <section className="container mx-auto px-4 py-20">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {storyData.map((story) => (
                            <div key={story.id} className="group cursor-pointer">
                                <div className="aspect-video bg-gray-900 rounded-lg mb-4 overflow-hidden">
                                    <div className="w-full h-full bg-gray-800 group-hover:scale-105 transition-transform duration-300">
                                        <img src={story.image} alt={story.title} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
                                <p className="text-gray-400">{story.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            {/* Header section */}
            <div className="px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl pt-24 text-center sm:pt-40">
                    <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">We love sneakerheads</h1>
                    <p className="mt-8 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8">
                        From everyday explorers to trendsetters, we’re here to support the people who walk their own path. Our mission? Deliver style, comfort, and confidence—one step at a time.

                    </p>
                </div>
            </div>

            {/* Content section */}
            <div className="mx-auto mt-20 max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
                    <div className="grid max-w-xl grid-cols-1 gap-8 text-base/7 text-gray-300 lg:max-w-none lg:grid-cols-2">
                        <div>
                            <p>
                                Quality shoes, built for your journey. Whether you're pounding pavement, dancing through nights, or chasing dreams—our footwear is made to keep up.

                                We obsess over fit, finish, and flair so you can focus on what really matters—living boldly. Our styles are tested, trusted, and loved by thousands.

                            </p>
                            <p className="mt-8">
                                We're not just about shoes—we're about stories. Every pair sold is a step into someone's lifestyle, hustle, or highlight.

                                We collaborate with creators, athletes, and street icons to bring exclusive designs you won’t find anywhere else. You walk the walk—we’ll bring the sole.

                            </p>
                        </div>
                        <div>
                            <p>
                                Every pair we design goes through rigorous testing for durability, comfort, and style. We source premium materials and work with skilled artisans to ensure lasting quality.

                                From first sketch to final lace, we obsess over every detail—because you deserve nothing less.

                            </p>
                            <p className="mt-8">
                                We stand behind every step you take with hassle-free returns, responsive customer support, and a growing community that’s always got your back.

                                When you buy from us, you’re not just getting shoes—you’re joining a movement that walks with purpose.

                            </p>
                        </div>
                    </div>
                    <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 sm:grid-cols-2 sm:gap-y-16 lg:mt-28 lg:grid-cols-4">
                        {stats.map((stat, statIdx) => (
                            <div key={statIdx} className="flex flex-col-reverse gap-y-3 border-l border-white/20 pl-6">
                                <dt className="text-base/7 text-gray-300">{stat.label}</dt>
                                <dd className="text-3xl font-semibold tracking-tight text-white">{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>

            {/* Image section */}
            <div className="mt-32 sm:mt-40 xl:mx-auto xl:max-w-7xl xl:px-8">
                <img
                    alt=""
                    src="https://images.unsplash.com/photo-1633464129147-777bdcc97c1d?q=80&w=2984&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    className="aspect-9/4 w-full object-cover xl:rounded-3xl"
                />
            </div>

            {/* Values section */}
            <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-40 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">Our values</h2>
                    <p className="mt-6 text-lg/8 text-gray-300">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste
                        dolor cupiditate blanditiis.
                    </p>
                </div>
                <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 text-base/7 text-gray-300 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-16">
                    {values.map((value) => (
                        <div key={value.name} className="relative pl-9">
                            <dt className="inline font-semibold text-white">
                                <value.icon aria-hidden="true" className="absolute top-1 left-1 size-5 text-indigo-500" />
                                {value.name}
                            </dt>{' '}
                            <dd className="inline">{value.description}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            {/* Team section */}
            <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-40 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">Our team</h2>
                    <p className="mt-6 text-lg/8 text-gray-300">
                        We’re a dynamic group of individuals who are passionate about what we do and dedicated to delivering the
                        best results for our clients.
                    </p>
                </div>
                <ul
                    role="list"
                    className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3 xl:grid-cols-4"
                >
                    {team.map((person) => (
                        <li key={person.name}>
                            <img alt="" src={person.imageUrl} className="aspect-14/13 w-full rounded-2xl object-cover" />
                            <h3 className="mt-6 text-lg/8 font-semibold tracking-tight text-white">{person.name}</h3>
                            <p className="text-base/7 text-gray-300">{person.role}</p>
                            <p className="text-sm/6 text-gray-500">{person.location}</p>
                        </li>
                    ))}
                </ul>
            </div>

            {/* CTA section */}
            <div className="relative isolate -z-10 mt-32 sm:mt-40">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mx-auto flex max-w-2xl flex-col gap-16 bg-white/5 px-6 py-16 ring-1 ring-white/10 sm:rounded-3xl sm:p-8 lg:mx-0 lg:max-w-none lg:flex-row lg:items-center lg:py-20 xl:gap-x-20 xl:px-20">
                        <img
                            alt=""
                            src="https://images.unsplash.com/photo-1519338381761-c7523edc1f46?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80"
                            className="h-96 w-full flex-none rounded-2xl object-cover shadow-xl lg:aspect-square lg:h-auto lg:max-w-sm"
                        />
                        <div className="w-full flex-auto">
                            <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
                                Join our team
                            </h2>
                            <p className="mt-6 text-lg/8 text-pretty text-gray-300">
                                Lorem ipsum dolor sit amet consect adipisicing elit. Possimus magnam voluptatum cupiditate veritatis
                                in accusamus quisquam.
                            </p>
                            <ul
                                role="list"
                                className="mt-10 grid grid-cols-1 gap-x-8 gap-y-3 text-base/7 text-white sm:grid-cols-2"
                            >
                                {benefits.map((benefit) => (
                                    <li key={benefit} className="flex gap-x-3">
                                        <CheckCircleIcon aria-hidden="true" className="h-7 w-5 flex-none" />
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-10 flex">
                                <a href="#" className="text-sm/6 font-semibold text-indigo-400">
                                    See our job postings <span aria-hidden="true">&rarr;</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-16 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl"
                >
                    <div
                        style={{
                            clipPath:
                                'polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)',
                        }}
                        className="aspect-1318/752 w-[82.375rem] flex-none bg-linear-to-r from-[#80caff] to-[#4f46e5] opacity-25"
                    />
                </div>
            </div>

        </div>
    )
}
