import Sun from './Sun';
import Planet from './Planet';
import Satellite from './Satellite';

// Planet data with realistic size ratios (relative to Earth = 1)
// Sizes are scaled down for visualization but maintain relative proportions
const planets = [
    {
        name: 'Mercury',
        size: 0.38,
        distance: 5,
        color: '#8C7853',
        speed: 0.47,
        texture: '/textures/mercury.png',
        description: "বুধ সৌরজগতের ক্ষুদ্রতম এবং সূর্যের সবচেয়ে কাছের গ্রহ। দিনের বেলা এটি প্রচণ্ড গরম থাকে কিন্তু রাতে জমে বরফ হয়ে যায়!",
        funFact: "বুধ গ্রহ সবচেয়ে দ্রুতগামী, এটি মাত্র ৮৮ দিনে সূর্যকে একবার প্রদক্ষিণ করে!",
        temperature: "৪৩০°সে (দিন) / -১৮০°সে (রাত)",
        moons: 0,
        satellites: []
    },
    {
        name: 'Venus',
        size: 0.95,
        distance: 7,
        color: '#FFC649',
        speed: 0.35,
        texture: '/textures/venus.png',
        description: "শুক্র সৌরজগতের সবচেয়ে উষ্ণ গ্রহ। এর ঘন মেঘ কম্বলের মতো তাপ আটকে রাখে।",
        funFact: "অন্যান্য গ্রহের তুলনায় শুক্র উল্টো দিকে ঘোরে! সেখানে সূর্য পশ্চিম দিকে ওঠে।",
        temperature: "৪৬২°সে",
        moons: 0,
        satellites: []
    },
    {
        name: 'Earth',
        size: 1,
        distance: 9,
        color: '#4A90E2',
        speed: 0.3,
        texture: '/textures/earth.png',
        description: "পৃথিবী আমাদের বাড়ি! এটিই একমাত্র গ্রহ যেখানে আমরা জানি প্রাণ এবং তরল পানি আছে।",
        funFact: "পৃথিবী পুরোপুরি গোল নয়; এটি মেরু অঞ্চলে কিছুটা চ্যাপ্টা।",
        temperature: "১৫°সে (গড়)",
        moons: 1,
        satellites: [
            { name: 'Moon', size: 0.27, distance: 1.5, speed: 1.0 }
        ]
    },
    {
        name: 'Mars',
        size: 0.53,
        distance: 11,
        color: '#E27B58',
        speed: 0.24,
        texture: '/textures/mars.png',
        description: "মঙ্গলের মাটির রঙের জন্য একে লাল গ্রহ বলা হয়। সৌরজগতের সবচেয়ে বড় আগ্নেয়গিরি এখানেই আছে!",
        funFact: "মঙ্গলে ধূলিঝড় হয় যা মাসের পর মাস পুরো গ্রহ ঢেকে রাখতে পারে।",
        temperature: "-৬৩°সে",
        moons: 2,
        satellites: [
            { name: 'Phobos', size: 0.08, distance: 0.8, speed: 2.5 },
            { name: 'Deimos', size: 0.06, distance: 1.2, speed: 1.8 }
        ]
    },
    {
        name: 'Jupiter',
        size: 3.5,
        distance: 15,
        color: '#C88B3A',
        speed: 0.13,
        texture: '/textures/jupiter.png',
        description: "বৃহস্পতি সবচেয়ে বড় গ্রহ। এটি একটি গ্যাসীয় দৈত্য যার 'গ্রেট রেড স্পট' আসলে একটি বিশাল ঝড়!",
        funFact: "বৃহস্পতির ভেতরে ১,৩০০টি পৃথিবী এঁটে যাবে!",
        temperature: "-১৪৫°সে",
        moons: 79,
        satellites: [
            { name: 'Io', size: 0.28, distance: 3.5, speed: 1.5 },
            { name: 'Europa', size: 0.24, distance: 4.2, speed: 1.2 },
            { name: 'Ganymede', size: 0.41, distance: 5.0, speed: 0.9 },
            { name: 'Callisto', size: 0.38, distance: 6.0, speed: 0.7 }
        ]
    },
    {
        name: 'Saturn',
        size: 3.0,
        distance: 19,
        color: '#FAD5A5',
        speed: 0.097,
        texture: '/textures/saturn.png',
        hasRing: true,
        description: "শনি তার সুন্দর বরফ ও পাথরের বলয়ের জন্য বিখ্যাত। এটি বৃহস্পতির মতোই একটি গ্যাসীয় দৈত্য।",
        funFact: "শনি গ্রহ এত হালকা যে যথেষ্ট বড় বাথটাব পেলে এটি পানিতে ভাসবে!",
        temperature: "-১৭৮°সে",
        moons: 82,
        satellites: [
            { name: 'Titan', size: 0.40, distance: 4.5, speed: 0.8 }
        ]
    },
    {
        name: 'Uranus',
        size: 2.0,
        distance: 23,
        color: '#4FD0E7',
        speed: 0.068,
        texture: '/textures/uranus.png',
        description: "ইউরেনাস একটি বরফ দৈত্য। এটি কাত হয়ে ঘোরে, যেন বলের মতো গড়িয়ে গড়িয়ে সূর্যের চারপাশে ঘুরছে!",
        funFact: "ইউরেনাস সৌরজগতের সবচেয়ে শীতল গ্রহ।",
        temperature: "-২২৪°সে",
        moons: 27,
        satellites: []
    },
    {
        name: 'Neptune',
        size: 2.0,
        distance: 27,
        color: '#4166F5',
        speed: 0.054,
        texture: '/textures/neptune.png',
        description: "নেপচুন অন্ধকার, শীতল এবং ঝোড়ো। এটি সূর্য থেকে সবচেয়ে দূরের গ্রহ।",
        funFact: "নেপচুনে সৌরজগতের সবচেয়ে শক্তিশালী বাতাস বয়, যার গতিবেগ ঘণ্টায় ১,২০০ মাইল!",
        temperature: "-২১৪°সে",
        moons: 14,
        satellites: []
    }
];

export default function SolarSystem({ onSelect }) {
    return (
        <>
            <Sun onSelect={onSelect} />
            {planets.map((planet) => (
                <Planet
                    key={planet.name}
                    name={planet.name}
                    size={planet.size}
                    distance={planet.distance}
                    color={planet.color}
                    speed={planet.speed}
                    texture={planet.texture}
                    hasRing={planet.hasRing}
                    onSelect={() => onSelect(planet)}
                >
                    {/* Render satellites for this planet */}
                    {planet.satellites && planet.satellites.map((satellite, index) => (
                        <Satellite
                            key={satellite.name}
                            name={satellite.name}
                            size={satellite.size}
                            distance={satellite.distance}
                            speed={satellite.speed}
                            startAngle={index * (Math.PI / 2)}
                        />
                    ))}
                </Planet>
            ))}
        </>
    );
}
