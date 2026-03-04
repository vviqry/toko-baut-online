// Sample products for demonstration
// Run this in browser console to add sample products

const sampleProducts = [
    {
        id: "sample1",
        name: "Baut M8 x 50mm Stainless Steel",
        category: "baut",
        price: 2500,
        stock: 500,
        description: "Baut hexagon M8 panjang 50mm, bahan stainless steel anti karat",
        image: "images/baut_m8.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample2",
        name: "Mur M8 Stainless Steel",
        category: "mur",
        price: 1500,
        stock: 1000,
        description: "Mur hexagon M8, bahan stainless steel anti karat",
        image: "images/mur_m8.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample3", 
        name: "Ring Plat M8",
        category: "ring",
        price: 500,
        stock: 2000,
        description: "Ring plat/washer ukuran M8",
        image: "images/ring_m8.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample4",
        name: "Sekrup Gypsum 1 inch",
        category: "sekrup",
        price: 150,
        stock: 5000,
        description: "Sekrup gypsum/drywall 1 inch, kepala philips",
        image: "images/sekrup_gypsum.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample5",
        name: "V-Belt A68 Mesin Bajak",
        category: "vbelt",
        price: 85000,
        stock: 50,
        description: "V-Belt ukuran A68 untuk mesin bajak sawah dan traktor tangan",
        image: "images/vbelt.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample6",
        name: "V-Belt B72 Traktor",
        category: "vbelt",
        price: 95000,
        stock: 30,
        description: "V-Belt ukuran B72 untuk traktor pertanian",
        image: "images/vbelt.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample7",
        name: "Bearing 6205 Mesin Giling",
        category: "bearing",
        price: 45000,
        stock: 100,
        description: "Bearing/laher 6205 untuk mesin giling padi dan mesin pertanian",
        image: "images/bearing.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample8",
        name: "Baut Mata Bajak M12 x 80mm",
        category: "pertanian",
        price: 15000,
        stock: 200,
        description: "Baut khusus untuk mata bajak traktor, ukuran M12 panjang 80mm",
        image: "images/baut_bajak.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample9",
        name: "Pin Rotary Traktor",
        category: "pertanian",
        price: 25000,
        stock: 150,
        description: "Pin pengunci rotary untuk traktor tangan",
        image: "images/pin_rotary.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample10",
        name: "Kunci Ring Pas Set 8-24mm",
        category: "kunci",
        price: 175000,
        stock: 25,
        description: "Set kunci ring pas 14 pcs ukuran 8-24mm",
        image: "images/kunci_set.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample11",
        name: "Fisher Nylon M8",
        category: "fisher",
        price: 800,
        stock: 1000,
        description: "Fisher/anchor plastik nylon ukuran M8 untuk dinding beton",
        image: "images/fisher.png",
        createdAt: new Date().toISOString()
    },
    {
        id: "sample12",
        name: "Paku Beton 3 inch",
        category: "paku",
        price: 300,
        stock: 3000,
        description: "Paku beton/masonry nail 3 inch",
        image: "images/paku_beton.png",
        createdAt: new Date().toISOString()
    }
];

// Save to localStorage
localStorage.setItem('products', JSON.stringify(sampleProducts));
console.log('Sample products loaded!');
