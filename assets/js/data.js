const products = [
    // Men's Collection
    {
        id: 1,
        name: "Classic Linen Shirt",
        category: "Men",
        season: "Summer",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Breathable linen shirt perfect for summer days.",
        new: true
    },
    {
        id: 2,
        name: "Slim Fit Chinos",
        category: "Men",
        season: "Summer",
        price: 55.00,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Versatile chinos that go with everything.",
        new: false
    },
    {
        id: 3,
        name: "Wool Blend Coat",
        category: "Men",
        season: "Winter",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1617137968427-b2b6b327454b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Stay warm in style with this premium coat.",
        new: true
    },
    {
        id: 4,
        name: "Cable Knit Sweater",
        category: "Men",
        season: "Winter",
        price: 65.00,
        image: "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Classic cable knit pattern for cozy comfort.",
        new: false
    },
    
    // Women's Collection
    {
        id: 5,
        name: "Floral Summer Dress",
        category: "Women",
        season: "Summer",
        price: 49.00,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Lightweight dress with beautiful floral patterns.",
        new: true
    },
    {
        id: 6,
        name: "Denim Shorts",
        category: "Women",
        season: "Summer",
        price: 35.00,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Classic denim shorts for everyday wear.",
        new: false
    },
    {
        id: 7,
        name: "Puffer Jacket",
        category: "Women",
        season: "Winter",
        price: 95.00,
        image: "https://images.unsplash.com/photo-1545595895-467664653696?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Insulated puffer jacket to beat the cold.",
        new: false
    },
    {
        id: 8,
        name: "Cashmere Scarf",
        category: "Women",
        season: "Winter",
        price: 40.00,
        image: "https://images.unsplash.com/photo-1601002340656-b072c4ce05c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Soft and luxurious cashmere blend.",
        new: true
    },

    // Kids' Collection
    {
        id: 9,
        name: "Cotton T-Shirt Set",
        category: "Kids",
        season: "Summer",
        price: 25.00,
        image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Pack of 3 soft cotton t-shirts.",
        new: false
    },
    {
        id: 10,
        name: "Summer Sandals",
        category: "Kids",
        season: "Summer",
        price: 20.00,
        image: "https://images.unsplash.com/photo-1514989940723-e88754dfe639?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Comfortable sandals for active kids.",
        new: false
    },
    {
        id: 11,
        name: "Fleece Hoodie",
        category: "Kids",
        season: "Winter",
        price: 30.00,
        image: "https://images.unsplash.com/photo-1519238263496-635367b0bfdf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Warm fleece hoodie with zip.",
        new: true
    },
    {
        id: 12,
        name: "Winter Beanie",
        category: "Kids",
        season: "Winter",
        price: 15.00,
        image: "https://images.unsplash.com/photo-1616880293149-a3d827f3074d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        description: "Cute beanie to keep little heads warm.",
        new: false
    }
];

if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(products));
}
