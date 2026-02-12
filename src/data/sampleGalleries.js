// High-quality Unsplash photos organized into gallery collections
const sampleGalleries = [
    {
        id: 'williams-wedding',
        title: 'The Williams Wedding',
        subtitle: 'A Love Story in Golden Hour',
        date: 'October 14, 2025',
        photographer: {
            name: 'Lumashare Studio',
            logo: null,
        },
        coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=90',
        pin: null,
        sets: [
            {
                id: 'highlights',
                name: 'Highlights',
                description: 'The best moments from your special day',
                photos: [
                    { id: 'w1', src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=85', full: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=90', width: 1920, height: 1280, alt: 'Wedding ceremony' },
                    { id: 'w2', src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=85', full: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1920&q=90', width: 1280, height: 1920, alt: 'Bridal bouquet' },
                    { id: 'w3', src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=85', full: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&q=90', width: 1920, height: 1280, alt: 'Couple walking' },
                    { id: 'w4', src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=85', full: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920&q=90', width: 1920, height: 1280, alt: 'First kiss' },
                    { id: 'w5', src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=85', full: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1920&q=90', width: 1280, height: 1920, alt: 'Wedding rings' },
                    { id: 'w6', src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=85', full: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1920&q=90', width: 1920, height: 1280, alt: 'Dance floor' },
                ],
            },
            {
                id: 'ceremony',
                name: 'Ceremony',
                description: 'The vows, the tears, the joy',
                photos: [
                    { id: 'c1', src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=85', full: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&q=90', width: 1920, height: 1280, alt: 'Ceremony setup' },
                    { id: 'c2', src: 'https://images.unsplash.com/photo-1525772764200-be829a350797?w=800&q=85', full: 'https://images.unsplash.com/photo-1525772764200-be829a350797?w=1920&q=90', width: 1280, height: 1920, alt: 'Walking down aisle' },
                    { id: 'c3', src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=85', full: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1920&q=90', width: 1920, height: 1280, alt: 'Exchange of vows' },
                    { id: 'c4', src: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=800&q=85', full: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=1920&q=90', width: 1920, height: 1080, alt: 'Ring exchange' },
                    { id: 'c5', src: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=800&q=85', full: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=1920&q=90', width: 1280, height: 1920, alt: 'Celebration' },
                ],
            },
            {
                id: 'reception',
                name: 'Reception',
                description: 'Dinner, dancing, and celebration',
                photos: [
                    { id: 'r1', src: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=800&q=85', full: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=1920&q=90', width: 1920, height: 1280, alt: 'Table setting' },
                    { id: 'r2', src: 'https://images.unsplash.com/photo-1470290378698-263fa7ca60ab?w=800&q=85', full: 'https://images.unsplash.com/photo-1470290378698-263fa7ca60ab?w=1920&q=90', width: 1920, height: 1280, alt: 'Wedding cake' },
                    { id: 'r3', src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=85', full: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=1920&q=90', width: 1280, height: 1920, alt: 'First dance' },
                    { id: 'r4', src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=800&q=85', full: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=1920&q=90', width: 1920, height: 1280, alt: 'Toast' },
                    { id: 'r5', src: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=800&q=85', full: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=1920&q=90', width: 1920, height: 1280, alt: 'Party' },
                    { id: 'r6', src: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=85', full: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1920&q=90', width: 1920, height: 1280, alt: 'Sparkler exit' },
                ],
            },
            {
                id: 'portraits',
                name: 'Portraits',
                description: 'Beautiful couple and family portraits',
                photos: [
                    { id: 'p1', src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800&q=85', full: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1920&q=90', width: 1280, height: 1920, alt: 'Couple portrait' },
                    { id: 'p2', src: 'https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=800&q=85', full: 'https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=1920&q=90', width: 1920, height: 1280, alt: 'Sunset portrait' },
                    { id: 'p3', src: 'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=800&q=85', full: 'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=1920&q=90', width: 1280, height: 1920, alt: 'Bridal portrait' },
                    { id: 'p4', src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=85', full: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1920&q=90', width: 1920, height: 1280, alt: 'Group photo' },
                ],
            },
        ],
    },
    {
        id: 'harper-portraits',
        title: 'Harper Family Session',
        subtitle: 'Autumn Warmth',
        date: 'November 3, 2025',
        photographer: {
            name: 'Lumashare Studio',
            logo: null,
        },
        coverImage: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1920&q=90',
        pin: null,
        sets: [
            {
                id: 'family',
                name: 'Family',
                description: 'Togetherness and love',
                photos: [
                    { id: 'f1', src: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=85', full: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1920&q=90', width: 1920, height: 1280, alt: 'Family together' },
                    { id: 'f2', src: 'https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?w=800&q=85', full: 'https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?w=1920&q=90', width: 1280, height: 1920, alt: 'Parent and child' },
                    { id: 'f3', src: 'https://images.unsplash.com/photo-1596389966259-f865fcb27289?w=800&q=85', full: 'https://images.unsplash.com/photo-1596389966259-f865fcb27289?w=1920&q=90', width: 1920, height: 1280, alt: 'Kids playing' },
                    { id: 'f4', src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=85', full: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1920&q=90', width: 1920, height: 1280, alt: 'Family walking' },
                    { id: 'f5', src: 'https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?w=800&q=85', full: 'https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?w=1920&q=90', width: 1280, height: 1920, alt: 'Portrait' },
                ],
            },
            {
                id: 'candid',
                name: 'Candid Moments',
                description: 'Natural, unscripted joy',
                photos: [
                    { id: 'cn1', src: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=800&q=85', full: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=1920&q=90', width: 1920, height: 1280, alt: 'Laughing together' },
                    { id: 'cn2', src: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=85', full: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1920&q=90', width: 1920, height: 1280, alt: 'Playing outdoors' },
                    { id: 'cn3', src: 'https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?w=800&q=85', full: 'https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?w=1920&q=90', width: 1280, height: 1920, alt: 'Candid smile' },
                    { id: 'cn4', src: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=800&q=85', full: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=1920&q=90', width: 1920, height: 1280, alt: 'Golden hour' },
                ],
            },
        ],
    },
    {
        id: 'chen-engagement',
        title: 'Sarah & James Engagement',
        subtitle: 'Downtown Magic',
        date: 'September 22, 2025',
        photographer: {
            name: 'Lumashare Studio',
            logo: null,
        },
        coverImage: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1920&q=90',
        pin: null,
        sets: [
            {
                id: 'downtown',
                name: 'Downtown',
                description: 'Urban romance under city lights',
                photos: [
                    { id: 'e1', src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=85', full: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1920&q=90', width: 1920, height: 1280, alt: 'Couple downtown' },
                    { id: 'e2', src: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=800&q=85', full: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=1920&q=90', width: 1280, height: 1920, alt: 'Street portrait' },
                    { id: 'e3', src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=85', full: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1920&q=90', width: 1920, height: 1280, alt: 'Bridge shot' },
                    { id: 'e4', src: 'https://images.unsplash.com/photo-1529543544282-ea670407fda0?w=800&q=85', full: 'https://images.unsplash.com/photo-1529543544282-ea670407fda0?w=1920&q=90', width: 1920, height: 1280, alt: 'Cafe moment' },
                    { id: 'e5', src: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=85', full: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1920&q=90', width: 1280, height: 1920, alt: 'Sunset embrace' },
                    { id: 'e6', src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=800&q=85', full: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=1920&q=90', width: 1920, height: 1280, alt: 'Ring detail' },
                ],
            },
            {
                id: 'park',
                name: 'The Park',
                description: 'Nature and tranquility',
                photos: [
                    { id: 'pk1', src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=800&q=85', full: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=1920&q=90', width: 1920, height: 1280, alt: 'Park walk' },
                    { id: 'pk2', src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=85', full: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1920&q=90', width: 1920, height: 1280, alt: 'Laughing couple' },
                    { id: 'pk3', src: 'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=800&q=85', full: 'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=1920&q=90', width: 1280, height: 1920, alt: 'Tree-lined path' },
                    { id: 'pk4', src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800&q=85', full: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1920&q=90', width: 1280, height: 1920, alt: 'Golden leaves' },
                ],
            },
        ],
    },
];

export default sampleGalleries;

// Helper to get all photos from a gallery (flattened)
export function getAllPhotos(gallery) {
    return gallery.sets.flatMap(set => set.photos);
}

// Helper to get photo count
export function getPhotoCount(gallery) {
    return gallery.sets.reduce((sum, set) => sum + set.photos.length, 0);
}
