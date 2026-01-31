export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  promotion: string | null;
  imageUrl: string;
  imageHint: string;
  owner: string;
  joinDate: string;
  status: "Active" | "Pending" | "Suspended";
};

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'ครัวคุณต๋อย',
    cuisine: 'อาหารไทย',
    rating: 4.5,
    deliveryTime: '25-35 min',
    promotion: 'ส่งฟรี',
    imageUrl: '/images/restaurant-1.jpg',
    imageHint: 'thai food',
    owner: 'John Doe',
    joinDate: '2023-01-15',
    status: 'Active',
  },
  {
    id: '2',
    name: 'พิซซ่าพาเลซ',
    cuisine: 'อาหารอิตาเลียน',
    rating: 4.8,
    deliveryTime: '30-40 min',
    promotion: 'ลด 20%',
    imageUrl: '/images/restaurant-2.jpg',
    imageHint: 'pizza restaurant',
    owner: 'Jane Smith',
    joinDate: '2023-02-20',
    status: 'Active',
  },
  {
    id: '3',
    name: 'ซูชิเซน',
    cuisine: 'อาหารญี่ปุ่น',
    rating: 4.9,
    deliveryTime: '35-45 min',
    promotion: null,
    imageUrl: '/images/restaurant-3.jpg',
    imageHint: 'sushi platter',
    owner: 'Kenji Tanaka',
    joinDate: '2023-03-10',
    status: 'Pending',
  },
  {
    id: '4',
    name: 'เบอร์เกอร์บาร์น',
    cuisine: 'อาหารอเมริกัน',
    rating: 4.3,
    deliveryTime: '20-30 min',
    promotion: 'ซื้อ 1 แถม 1',
    imageUrl: '/images/restaurant-4.jpg',
    imageHint: 'gourmet burger',
    owner: 'Mike Johnson',
    joinDate: '2023-04-05',
    status: 'Suspended',
  },
  {
    id: '5',
    name: 'ทาโก้เฟียสต้า',
    cuisine: 'อาหารเม็กซิกัน',
    rating: 4.6,
    deliveryTime: '25-35 min',
    promotion: null,
    imageUrl: '/images/restaurant-5.jpg',
    imageHint: 'assortment tacos',
    owner: 'Maria Garcia',
    joinDate: '2023-05-12',
    status: 'Active',
  },
  {
    id: '6',
    name: 'บั๋นหมี่บลิส',
    cuisine: 'อาหารเวียดนาม',
    rating: 4.7,
    deliveryTime: '30-40 min',
    promotion: 'ลด 10%',
    imageUrl: '/images/restaurant-6.jpg',
    imageHint: 'banh mi',
    owner: 'Linh Nguyen',
    joinDate: '2023-06-01',
    status: 'Active',
  },
];

export const menu = {
  '1': {
    categories: [
      {
        name: 'อาหารจานหลัก',
        items: [
          { id: 'm1-1', name: 'ผัดไทย', price: 120, description: 'ก๋วยเตี๋ยวผัดแบบดั้งเดิมใส่กุ้ง', imageUrl: '/images/food-1.jpg', imageHint: 'pad thai' },
          { id: 'm1-2', name: 'แกงเขียวหวาน', price: 150, description: 'แกงเขียวหวานรสจัดจ้านใส่ไก่', imageUrl: '/images/food-2.jpg', imageHint: 'green curry' },
        ],
      },
      {
        name: 'อาหารเรียกน้ำย่อย',
        items: [
          { id: 'm1-3', name: 'ปอเปี๊ยะ', price: 80, description: 'ปอเปี๊ยะผักทอดกรอบ', imageUrl: '/images/food-3.jpg', imageHint: 'spring rolls' },
        ],
      },
    ],
  },
  '2': {
    categories: [
      {
        name: 'พิซซ่า',
        items: [
          { id: 'm2-1', name: 'พิซซ่ามาร์เกอริต้า', price: 250, description: 'มะเขือเทศ, มอสซาเรลล่า และใบโหระพา', imageUrl: '/images/food-4.jpg', imageHint: 'margherita pizza' },
          { id: 'm2-2', name: 'พิซซ่าเปปเปอโรนี', price: 280, description: 'เต็มไปด้วยเปปเปอโรนีและชีส', imageUrl: '/images/food-5.jpg', imageHint: 'pepperoni pizza' },
        ],
      },
    ],
  },
  '5': {
    categories: [
      {
        name: 'อาหารจานหลัก',
        items: [
          { id: 'm5-1', name: 'ทาโก้เนื้อย่าง', price: 130, description: 'ทาโก้เนื้อย่างเสิร์ฟพร้อมหัวหอมและผักชี', imageUrl: '/images/food-6.jpg', imageHint: 'steak tacos' },
          { id: 'm5-2', name: 'เบอร์ริโต้ไก่', price: 160, description: 'เบอร์ริโต้ขนาดใหญ่สอดไส้ไก่, ข้าว และถั่ว', imageUrl: '/images/food-7.jpg', imageHint: 'chicken burrito' },
        ],
      },
      {
        name: 'ของทานเล่น',
        items: [
          { id: 'm5-3', name: 'ชิปส์และกัวคาโมเล่', price: 90, description: 'กัวคาโมเล่ทำสดใหม่พร้อมชิปส์กรอบ', imageUrl: '/images/food-8.jpg', imageHint: 'chips guacamole' },
        ],
      },
    ],
  },
  '6': {
    categories: [
      {
        name: 'บั๋นหมี่',
        items: [
          { id: 'm6-1', name: 'บั๋นหมี่หมูคลาสสิก', price: 110, description: 'ขนมปังฝรั่งเศสเวียดนามใส่หมูย่าง, ปาเต้ และผักดอง', imageUrl: '/images/food-9.jpg', imageHint: 'pork banh mi' },
          { id: 'm6-2', name: 'บั๋นหมี่ไก่ตะไคร้', price: 115, description: 'ไก่ตะไคร้รสเด็ดในขนมปังฝรั่งเศสกรอบ', imageUrl: '/images/food-10.jpg', imageHint: 'chicken banh mi' },
        ],
      },
      {
        name: 'ก๋วยเตี๋ยว',
        items: [
          { id: 'm6-3', name: 'เฝอเนื้อ', price: 180, description: 'ซุปก๋วยเตี๋ยวเนื้อรสชาติเข้มข้น', imageUrl: '/images/food-11.jpg', imageHint: 'beef pho' },
        ],
      },
    ],
  },
};

export const orderDetails = {
  'xyz-123': {
    id: 'xyz-123',
    restaurantName: 'ครัวคุณต๋อย',
    status: 'จัดส่งแล้ว',
    estimatedDelivery: '3:30 PM',
    items: [
      { name: 'ผัดไทย', quantity: 1, price: 120 },
      { name: 'ปอเปี๊ยะ', quantity: 2, price: 160 },
    ],
    subtotal: 280,
    deliveryFee: 20,
    total: 300,
    currentStep: 4,
    steps: [
      { name: 'สั่งซื้อแล้ว', time: '3:05 PM' },
      { name: 'กำลังเตรียม', time: '3:10 PM' },
      { name: 'กำลังจัดส่ง', time: '3:20 PM' },
      { name: 'จัดส่งแล้ว', time: '3:28 PM' },
    ],
  },
};
