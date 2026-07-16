/* This is where users and restaurants are saved.
The assignment says the server should save data in memory,
meaning the data disappears when the server restarts.
In-memory data store */
const memoryStore = {
    users: [
        {
            id: '1',
            username: 'globaluser',
            password: 'WoltDemo123',
            fullName: 'Global User',
            phone: '0501234567',
            address: 'Main Street 1',
            image: '',
            isAdmin: true,
            createdAt: new Date('2026-06-20T10:00:00.000Z').toISOString()
        }
    ],
    restaurants: [
        {
            id: '1',
            name: 'Pizza Palace',
            address: 'King David St 10',
            phone: '0521234567',
            description: 'Wood-fired pizza, fresh salads and tasty sides.',
            createdAt: new Date('2026-06-20T11:00:00.000Z').toISOString()
        },
        {
            id: '2',
            name: 'Sushi Corner',
            address: 'Herzl 22',
            phone: '0549876543',
            description: 'Fresh sushi rolls, bowls and Japanese snacks.',
            createdAt: new Date('2026-06-20T12:00:00.000Z').toISOString()
        },
        {
            id: '3',
            name: 'Burger Barn',
            address: 'Allenby 45',
            phone: '0501112222',
            description: 'Juicy burgers, crispy fries and cool milkshakes.',
            createdAt: new Date('2026-06-20T13:00:00.000Z').toISOString()
        },
        {
            id: '4',
            name: 'Pasta Fresca',
            address: 'Ibn Gabirol 20',
            phone: '0532223344',
            description: 'Fresh Italian pasta, sauces and warm focaccia.',
            createdAt: new Date('2026-06-20T13:30:00.000Z').toISOString()
        },
        {
            id: '5',
            name: 'Green Bowl',
            address: 'Ben Yehuda 14',
            phone: '0556677889',
            description: 'Colorful poke bowls and healthy Mediterranean meals.',
            createdAt: new Date('2026-06-20T13:45:00.000Z').toISOString()
        }
    ],
    products: [
        {
            id: 'p1',
            restaurantId: '1',
            name: 'Margherita Pizza',
            description: 'Classic pizza with tomato, mozzarella and basil.',
            priceCents: 6200,
            isAvailable: true,
            createdAt: new Date('2026-06-20T11:05:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T11:05:00.000Z').toISOString()
        },
        {
            id: 'p2',
            restaurantId: '1',
            name: 'Garlic Knots',
            description: 'Soft knots topped with garlic butter and herbs.',
            priceCents: 2500,
            isAvailable: true,
            createdAt: new Date('2026-06-20T11:10:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T11:10:00.000Z').toISOString()
        },
        {
            id: 'p3',
            restaurantId: '2',
            name: 'Salmon Roll',
            description: 'Fresh salmon roll with avocado and sesame.',
            priceCents: 5400,
            isAvailable: true,
            createdAt: new Date('2026-06-20T12:05:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T12:05:00.000Z').toISOString()
        },
        {
            id: 'p4',
            restaurantId: '2',
            name: 'California Roll',
            description: 'Crab, avocado, cucumber and sesame seeds.',
            priceCents: 4900,
            isAvailable: true,
            createdAt: new Date('2026-06-20T12:15:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T12:15:00.000Z').toISOString()
        },
        {
            id: 'p5',
            restaurantId: '3',
            name: 'Classic Cheeseburger',
            description: 'Beef patty, cheddar, lettuce, tomato and pickles.',
            priceCents: 5600,
            isAvailable: true,
            createdAt: new Date('2026-06-20T13:05:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T13:05:00.000Z').toISOString()
        },
        {
            id: 'p6',
            restaurantId: '3',
            name: 'Sweet Potato Fries',
            description: 'Crispy sweet potato fries served with dip.',
            priceCents: 2700,
            isAvailable: true,
            createdAt: new Date('2026-06-20T13:10:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T13:10:00.000Z').toISOString()
        },
        {
            id: 'p7',
            restaurantId: '4',
            name: 'Creamy Mushroom Pasta',
            description: 'Fresh pasta with mushrooms and parmesan.',
            priceCents: 5800,
            isAvailable: true,
            createdAt: new Date('2026-06-20T13:35:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T13:35:00.000Z').toISOString()
        },
        {
            id: 'p8',
            restaurantId: '4',
            name: 'Herb Focaccia',
            description: 'Warm focaccia with olive oil and herbs.',
            priceCents: 2400,
            isAvailable: true,
            createdAt: new Date('2026-06-20T13:40:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T13:40:00.000Z').toISOString()
        },
        {
            id: 'p9',
            restaurantId: '5',
            name: 'Salmon Poke Bowl',
            description: 'Salmon, rice, avocado and fresh vegetables.',
            priceCents: 5900,
            isAvailable: true,
            createdAt: new Date('2026-06-20T13:50:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T13:50:00.000Z').toISOString()
        },
        {
            id: 'p10',
            restaurantId: '5',
            name: 'Mediterranean Bowl',
            description: 'Quinoa, vegetables, chickpeas and tahini.',
            priceCents: 4600,
            isAvailable: true,
            createdAt: new Date('2026-06-20T13:55:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T13:55:00.000Z').toISOString()
        },
        {
            id: 'p11',
            restaurantId: '5',
            name: 'Mediterranean Salad',
            description: 'Lettuce, cucumber, tomatoes, olives and feta.',
            priceCents: 4200,
            isAvailable: true,
            createdAt: new Date('2026-06-20T14:00:00.000Z').toISOString(),
            updatedAt: new Date('2026-06-20T14:00:00.000Z').toISOString()
        }
    ],
    orders: [       
    {
        id: 'o1',
        userId: '1',
        restaurantId: '1',
        products: [
            {
                id: 'p1',
                quantity: 1
            },
            {
                id: 'p2',
                quantity: 2
            }
        ],
        isHidden: false,
        createdAt: new Date('2026-06-20T14:00:00.000Z').toISOString()
    },
    {
        id: 'o2',
        userId: '1',
        restaurantId: '2',
        products: [
            {
                id: 'p3',
                quantity: 1
            }
        ],
        isHidden: false,
        createdAt: new Date('2026-06-20T15:00:00.000Z').toISOString()
    }
    ]
};

module.exports = memoryStore;
