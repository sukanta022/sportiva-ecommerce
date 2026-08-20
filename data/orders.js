export const orders = [
    {
        id: "ORD-1001",
        customer: "John Doe",
        email: "john@example.com",
        phone: "+1 234 567 890",
        date: "Aug 19, 2026",
        paymentStatus: "Paid",
        orderStatus: "Delivered",

        shipping: {
            address: "123 Main Street",
            city: "New York",
            state: "NY",
            zip: "10001",
            country: "United States",
        },

        items: [
            {
                id: 1,
                name: "Professional Football",
                category: "Football",
                price: 49.99,
                quantity: 2,
            },
            {
                id: 2,
                name: "Training Gloves",
                category: "Football",
                price: 24.99,
                quantity: 1,
            },
        ],

        shippingCost: 10,
    },

    {
        id: "ORD-1002",
        customer: "Alex Smith",
        email: "alex@example.com",
        phone: "+1 345 678 901",
        date: "Aug 18, 2026",
        paymentStatus: "Paid",
        orderStatus: "Shipped",

        shipping: {
            address: "45 Park Avenue",
            city: "Chicago",
            state: "IL",
            zip: "60601",
            country: "United States",
        },

        items: [
            {
                id: 3,
                name: "Cricket Bat",
                category: "Cricket",
                price: 59.99,
                quantity: 1,
            },
            {
                id: 4,
                name: "Cricket Ball",
                category: "Cricket",
                price: 14.99,
                quantity: 2,
            },
        ],

        shippingCost: 8,
    },

    {
        id: "ORD-1003",
        customer: "Sarah Wilson",
        email: "sarah@example.com",
        phone: "+1 456 789 012",
        date: "Aug 18, 2026",
        paymentStatus: "Pending",
        orderStatus: "Processing",

        shipping: {
            address: "78 Lake Road",
            city: "Boston",
            state: "MA",
            zip: "02108",
            country: "United States",
        },

        items: [
            {
                id: 5,
                name: "Running Shoes",
                category: "Running",
                price: 59.99,
                quantity: 1,
            },
        ],

        shippingCost: 5,
    },

    {
        id: "ORD-1004",
        customer: "Michael Brown",
        email: "michael@example.com",
        phone: "+1 567 890 123",
        date: "Aug 17, 2026",
        paymentStatus: "Paid",
        orderStatus: "Pending",

        shipping: {
            address: "90 Oak Street",
            city: "Seattle",
            state: "WA",
            zip: "98101",
            country: "United States",
        },

        items: [
            {
                id: 6,
                name: "Gym Dumbbells",
                category: "Fitness",
                price: 49.99,
                quantity: 4,
            },
        ],

        shippingCost: 15,
    },

    {
        id: "ORD-1005",
        customer: "Emma Davis",
        email: "emma@example.com",
        phone: "+1 678 901 234",
        date: "Aug 16, 2026",
        paymentStatus: "Failed",
        orderStatus: "Cancelled",

        shipping: {
            address: "12 River Road",
            city: "Denver",
            state: "CO",
            zip: "80202",
            country: "United States",
        },

        items: [
            {
                id: 7,
                name: "Fitness Resistance Bands",
                category: "Fitness",
                price: 59.99,
                quantity: 2,
            },
        ],

        shippingCost: 0,
    },

    {
        id: "ORD-1006",
        customer: "Daniel Wilson",
        email: "daniel@example.com",
        phone: "+1 789 012 345",
        date: "Aug 15, 2026",
        paymentStatus: "Paid",
        orderStatus: "Shipped",

        shipping: {
            address: "25 Green Street",
            city: "Austin",
            state: "TX",
            zip: "73301",
            country: "United States",
        },

        items: [
            {
                id: 8,
                name: "Training Football",
                category: "Football",
                price: 54.99,
                quantity: 2,
            },
            {
                id: 9,
                name: "Football Socks",
                category: "Football",
                price: 32.99,
                quantity: 1,
            },
        ],

        shippingCost: 10,
    },

    {
        id: "ORD-1007",
        customer: "Olivia Taylor",
        email: "olivia@example.com",
        phone: "+1 890 123 456",
        date: "Aug 14, 2026",
        paymentStatus: "Paid",
        orderStatus: "Delivered",

        shipping: {
            address: "56 Hill Street",
            city: "Portland",
            state: "OR",
            zip: "97201",
            country: "United States",
        },

        items: [
            {
                id: 10,
                name: "Running Water Bottle",
                category: "Running",
                price: 39.99,
                quantity: 1,
            },
        ],

        shippingCost: 0,
    },

    {
        id: "ORD-1008",
        customer: "James Anderson",
        email: "james@example.com",
        phone: "+1 901 234 567",
        date: "Aug 13, 2026",
        paymentStatus: "Paid",
        orderStatus: "Processing",

        shipping: {
            address: "88 Lake Avenue",
            city: "Miami",
            state: "FL",
            zip: "33101",
            country: "United States",
        },

        items: [
            {
                id: 11,
                name: "Adjustable Dumbbells",
                category: "Fitness",
                price: 59.99,
                quantity: 5,
            },
        ],

        shippingCost: 0,
    },

    {
        id: "ORD-1009",
        customer: "Sophia Martinez",
        email: "sophia@example.com",
        phone: "+1 012 345 678",
        date: "Aug 12, 2026",
        paymentStatus: "Pending",
        orderStatus: "Pending",

        shipping: {
            address: "17 Maple Street",
            city: "Dallas",
            state: "TX",
            zip: "75201",
            country: "United States",
        },

        items: [
            {
                id: 12,
                name: "Cricket Gloves",
                category: "Cricket",
                price: 54.99,
                quantity: 2,
            },
        ],

        shippingCost: 0,
    },

    {
        id: "ORD-1010",
        customer: "William Thomas",
        email: "william@example.com",
        phone: "+1 123 456 789",
        date: "Aug 11, 2026",
        paymentStatus: "Paid",
        orderStatus: "Delivered",

        shipping: {
            address: "41 Oak Avenue",
            city: "San Francisco",
            state: "CA",
            zip: "94102",
            country: "United States",
        },

        items: [
            {
                id: 13,
                name: "Professional Cricket Bat",
                category: "Cricket",
                price: 89.99,
                quantity: 2,
            },
        ],

        shippingCost: 10,
    },

    {
        id: "ORD-1011",
        customer: "Isabella Moore",
        email: "isabella@example.com",
        phone: "+1 234 567 890",
        date: "Aug 10, 2026",
        paymentStatus: "Paid",
        orderStatus: "Shipped",

        shipping: {
            address: "73 Pine Street",
            city: "Houston",
            state: "TX",
            zip: "77001",
            country: "United States",
        },

        items: [
            {
                id: 14,
                name: "Running Shoes",
                category: "Running",
                price: 49.99,
                quantity: 2,
            },
        ],

        shippingCost: 0,
    },

    {
        id: "ORD-1012",
        customer: "Lucas Martin",
        email: "lucas@example.com",
        phone: "+1 345 678 901",
        date: "Aug 09, 2026",
        paymentStatus: "Failed",
        orderStatus: "Cancelled",

        shipping: {
            address: "29 Sunset Boulevard",
            city: "Los Angeles",
            state: "CA",
            zip: "90001",
            country: "United States",
        },

        items: [
            {
                id: 15,
                name: "Home Gym Set",
                category: "Fitness",
                price: 59.99,
                quantity: 4,
            },
        ],

        shippingCost: 0,
    },
];