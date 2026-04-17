import { POI, Tour, Route as RouteType } from "./types";

export const LANGUAGES = [
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)' },
  { code: 'en', name: 'Tiếng Anh (US, UK, AU, CA)' },
  { code: 'ja', name: 'Tiếng Nhật (Japanese)' },
  { code: 'zh', name: 'Tiếng Trung (Mandarin Chinese)' },
  { code: 'de', name: 'Tiếng Đức (German)' },
  { code: 'fr', name: 'Tiếng Pháp (French)' },
  { code: 'es', name: 'Tiếng Tây Ban Nha (Spanish)' },
  { code: 'hi', name: 'Tiếng Hindi' },
  { code: 'ar', name: 'Tiếng Ả Rập (Arabic)' },
  { code: 'pt', name: 'Tiếng Bồ Đào Nha (Portuguese)' },
  { code: 'it', name: 'Tiếng Ý (Italian)' },
  { code: 'ko', name: 'Tiếng Hàn (Korean)' },
  { code: 'nl', name: 'Tiếng Hà Lan (Dutch)' },
  { code: 'tr', name: 'Tiếng Thổ Nhĩ Kỳ (Turkish)' },
];

export const MOCK_POIS: POI[] = [
  {
    id: "1",
    latitude: 10.7615,
    longitude: 106.7050,
    radius: 30,
    type: "FOOD",
    image: "https://picsum.photos/seed/vinhkhanh1/800/600",
    content: {
      vi: {
        name: "Ốc Đào Vĩnh Khánh",
        description: "Ốc Đào là một trong những thương hiệu hải sản lâu đời và nổi tiếng nhất tại Quận 4. Quán không chỉ thu hút thực khách bởi sự đa dạng của các loại ốc tươi sống mà còn bởi không gian mở rộng rãi, đậm chất nhậu vỉa hè Sài Gòn. Tại đây, bạn có thể tìm thấy từ những món ốc quen thuộc đến những loại hải sản cao cấp được chế biến tinh tế.",
        history: "Khởi đầu từ một xe đẩy nhỏ ven đường vào đầu những năm 2000, Ốc Đào đã phát triển thành một hệ thống nhà hàng nổi tiếng, gắn liền với sự chuyển mình của khu phố Vĩnh Khánh từ một con đường bình thường thành thiên đường ẩm thực.",
        culture: "Nơi đây phản ánh rõ nét văn hóa 'ăn ốc' của người Sài Gòn - một hoạt động xã hội không thể thiếu sau giờ làm việc, nơi mọi người cùng nhau trò chuyện, thưởng thức hải sản và tận hưởng không khí nhộn nhịp của phố phường.",
        specialties: ["Ốc hương trứng muối béo ngậy", "Càng ghẹ rang muối đậm đà", "Sò điệp nướng mỡ hành"],
        openingHours: "16:00 - 23:30",
        priceRange: "50.000đ - 250.000đ",
        tips: ["Nên đi sớm sau 17h để có chỗ ngồi tốt nhất.", "Đừng quên gọi thêm bánh mì để chấm nước sốt trứng muối."],
        transcript: "Chào mừng bạn đến với Ốc Đào Vĩnh Khánh, biểu tượng ẩm thực hải sản của Quận 4. Hãy tưởng tượng bạn đang ngồi giữa không gian nhộn nhịp, thưởng thức món ốc hương trứng muối béo ngậy tan chảy trong miệng, hay món càng ghẹ rang muối cay nồng đặc trưng. Đây không chỉ là một bữa ăn, mà là một trải nghiệm văn hóa vỉa hè đích thực của Sài Gòn. Chúc bạn có một buổi tối tuyệt vời và ngon miệng tại đây!"
      },
      en: {
        name: "Oc Dao Vinh Khanh",
        description: "Oc Dao is one of the oldest and most famous seafood brands in District 4. The restaurant attracts diners not only with its variety of fresh snails but also with its spacious open space, typical of Saigon's sidewalk drinking culture. Here, you can find everything from familiar snail dishes to high-end seafood prepared with sophistication.",
        history: "Starting from a small roadside cart in the early 2000s, Oc Dao has grown into a famous restaurant system, associated with the transformation of Vinh Khanh street from an ordinary road into a culinary paradise.",
        culture: "This place clearly reflects the 'snail eating' culture of Saigon people - an indispensable social activity after work, where people gather to chat, enjoy seafood, and soak up the bustling atmosphere of the streets.",
        specialties: ["Rich salted egg snails", "Flavorful roasted salt crab claws", "Grilled scallops with scallion oil"],
        openingHours: "4:00 PM - 11:30 PM",
        priceRange: "$2 - $12",
        tips: ["Go early after 5 PM for the best seating.", "Don't forget to order bread to dip in the salted egg sauce."],
        transcript: "Welcome to Oc Dao Vinh Khanh, the seafood culinary icon of District 4. Imagine yourself sitting in the bustling atmosphere, enjoying the rich salted egg snails melting in your mouth, or the signature spicy roasted salt crab claws. This is not just a meal, but an authentic Saigon sidewalk cultural experience. Have a wonderful and delicious evening here!"
      }
    }
  },
  {
    id: "2",
    latitude: 10.7618,
    longitude: 106.7052,
    radius: 25,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Ốc Oanh",
        description: "Ốc Oanh là điểm đến 'phải ghé' cho bất kỳ ai yêu thích hải sản khi đến đường Vĩnh Khánh. Quán nổi tiếng với những món ăn được tẩm ướp đậm đà, mang hương vị đặc trưng không lẫn vào đâu được. Không gian quán luôn tràn ngập tiếng cười nói và mùi thơm nức mũi của các loại sò, ốc đang được nướng trên bếp than hồng.",
        history: "Với hơn 15 năm kinh nghiệm, Ốc Oanh đã khẳng định vị thế của mình như một trong những quán ốc hàng đầu, góp phần tạo nên danh tiếng cho phố ẩm thực Quận 4.",
        culture: "Quán mang đậm chất đời thường, nơi bạn có thể thấy sự giao thoa giữa khách du lịch và người dân địa phương, cùng chia sẻ niềm đam mê với ẩm thực đường phố.",
        specialties: ["Ốc hương hoàng kim sốt trứng muối", "Sò điệp nướng mỡ hành", "Ốc móng tay xào rau muống"],
        openingHours: "15:00 - 22:30",
        priceRange: "60.000đ - 300.000đ",
        transcript: "Bạn đang đứng trước Ốc Oanh, một huyền thoại của phố ẩm thực Vĩnh Khánh. Món ốc hương hoàng kim ở đây là sự kết hợp hoàn hảo giữa thịt ốc giòn sần sật và nước sốt trứng muối béo ngậy, tạo nên một hương vị gây nghiện. Hãy thử cảm nhận sự nhộn nhịp của Quận 4 qua từng món hải sản tươi ngon và tận hưởng trọn vẹn tinh hoa ẩm thực đường phố Sài Gòn tại đây nhé."
      },
      en: {
        name: "Oc Oanh",
        description: "Oc Oanh is a 'must-visit' destination for any seafood lover coming to Vinh Khanh Street. The restaurant is famous for its richly seasoned dishes, with a unique flavor that cannot be confused. The space is always filled with laughter and the delicious aroma of various scallops and snails being grilled over charcoal.",
        history: "With over 15 years of experience, Oc Oanh has affirmed its position as one of the leading snail restaurants, contributing to the reputation of District 4's food street.",
        culture: "The restaurant is imbued with daily life, where you can see the intersection between tourists and locals, sharing a passion for street food.",
        specialties: ["Golden snail with salted egg sauce", "Grilled scallops with scallion oil", "Stir-fried razor clams with morning glory"],
        openingHours: "3:00 PM - 10:30 PM",
        priceRange: "$3 - $15",
        transcript: "You are standing in front of Oc Oanh, a legend of Vinh Khanh food street. The golden snail here is a perfect combination of crunchy snail meat and rich salted egg sauce, creating an addictive flavor. Experience the bustle of District 4 through each fresh seafood dish and fully enjoy the essence of Saigon street food here."
      }
    }
  },
  {
    id: "3",
    latitude: 10.7622,
    longitude: 106.7055,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Lẩu Bò Khu Nhà Cháy",
        description: "Lẩu Bò Khu Nhà Cháy là một địa chỉ ẩm thực mang tính biểu tượng, nổi tiếng với món lẩu bò gia truyền có hương vị đậm đà khó quên. Nước dùng ở đây được hầm từ xương bò nguyên chất trong nhiều giờ, kết hợp với các loại thảo mộc tự nhiên, tạo nên vị ngọt thanh và mùi thơm đặc trưng.",
        history: "Tên gọi 'Khu Nhà Cháy' bắt nguồn từ một sự kiện lịch sử của khu vực này từ nhiều thập kỷ trước. Từ một quán ăn nhỏ phục vụ người dân lao động, nơi đây đã trở thành điểm đến yêu thích của thực khách khắp Sài Gòn.",
        culture: "Quán phản ánh phong cách ăn uống bình dân nhưng ấm cúng của người dân Quận 4. Đây là nơi lý tưởng để gia đình và bạn bè quây quần bên nồi lẩu bốc khói nghi ngút trong những buổi tối se lạnh.",
        specialties: ["Lẩu bò thập cẩm đặc biệt", "Bò nướng ngói", "Tủy bò chưng cách thủy"],
        openingHours: "17:00 - 00:00",
        priceRange: "150.000đ - 400.000đ",
        transcript: "Bạn đang đứng trước Lẩu Bò Khu Nhà Cháy, nơi lưu giữ hương vị lẩu bò truyền thống của Sài Gòn. Hãy thử tưởng tượng nồi lẩu bốc khói với những miếng thịt bò tươi ngon, tủy bò béo ngậy và nước dùng ngọt thanh từ xương. Đừng quên món bò nướng ngói độc đáo, giúp giữ trọn vẹn vị ngọt tự nhiên của thịt. Một bữa tiệc vị giác đang chờ đón bạn tại đây."
      },
      en: {
        name: "Khu Nha Chay Beef Hotpot",
        description: "Khu Nha Chay Beef Hotpot is an iconic culinary address, famous for its traditional beef hotpot with an unforgettable rich flavor. The broth here is simmered from pure beef bones for many hours, combined with natural herbs, creating a sweet taste and characteristic aroma.",
        history: "The name 'Khu Nha Chay' originates from a historical event in this area decades ago. From a small eatery serving working people, it has become a favorite destination for diners across Saigon.",
        culture: "The restaurant reflects the popular but cozy dining style of District 4 people. It's an ideal place for families and friends to gather around a steaming hotpot on chilly evenings.",
        specialties: ["Special mixed beef hotpot", "Grilled beef on tiles", "Steamed beef marrow"],
        openingHours: "5:00 PM - 12:00 AM",
        priceRange: "$7 - $18",
        transcript: "You are standing in front of Khu Nha Chay Beef Hotpot, which preserves the traditional beef hotpot flavor of Saigon. Imagine a steaming hotpot with fresh beef slices, rich beef marrow, and sweet bone broth. Don't forget the unique grilled beef on tiles, which keeps the full natural sweetness of the meat. A feast for the senses awaits you here."
      }
    }
  },
  {
    id: "4",
    latitude: 10.7612,
    longitude: 106.7048,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Sườn Nướng Cao Bồi",
        description: "Sườn Nướng Cao Bồi mang đến phong cách BBQ đường phố hiện đại với những tảng sườn được tẩm ướp công phu và nướng chín vàng trên than hồng. Quán thu hút giới trẻ bởi không gian năng động, âm nhạc sôi động và hương vị món ăn đậm đà, phù hợp với khẩu vị người Sài Gòn.",
        history: "Dù mới xuất hiện trong vài năm gần đây, Sườn Nướng Cao Bồi đã nhanh chóng khẳng định được thương hiệu nhờ chất lượng món ăn ổn định và phong cách phục vụ trẻ trung.",
        culture: "Nơi đây đại diện cho sự đổi mới và hiện đại hóa của phố ẩm thực Vĩnh Khánh, nơi các giá trị truyền thống kết hợp hài hòa với xu hướng ẩm thực mới.",
        specialties: ["Sườn nướng tảng sốt BBQ", "Gà nướng muối ớt cay nồng", "Salad rau mầm"],
        openingHours: "16:30 - 23:30",
        priceRange: "100.000đ - 350.000đ",
        transcript: "Nếu bạn là tín đồ của các món nướng, Sườn Nướng Cao Bồi chính là thiên đường dành cho bạn. Những tảng sườn lớn được tẩm ướp gia vị bí truyền, nướng chín vàng đều trên than hồng, tỏa hương thơm nức mũi sẽ khiến bạn không thể cưỡng lại. Hãy cùng bạn bè tận hưởng không gian sôi động và những món nướng tuyệt hảo tại đây nhé."
      },
      en: {
        name: "Cowboy Grilled Ribs",
        description: "Cowboy Grilled Ribs brings a modern street BBQ style with elaborately marinated rib slabs grilled golden brown over charcoal. The restaurant attracts young people with its dynamic space, vibrant music, and rich flavors, suitable for Saigon people's tastes.",
        history: "Despite only appearing in recent years, Cowboy Grilled Ribs has quickly affirmed its brand thanks to consistent food quality and a youthful service style.",
        culture: "This place represents the innovation and modernization of Vinh Khanh food street, where traditional values harmonize with new culinary trends.",
        specialties: ["BBQ sauce grilled rib slabs", "Spicy salt and chili grilled chicken", "Sprout salad"],
        openingHours: "4:30 PM - 11:30 PM",
        priceRange: "$5 - $15",
        transcript: "If you are a fan of grilled dishes, Cowboy Grilled Ribs is the paradise for you. Large slabs of ribs marinated with secret spices, grilled golden brown over charcoal, emitting a delicious aroma will make you irresistible. Enjoy the vibrant space and excellent grilled dishes with your friends here."
      }
    }
  },
  {
    id: "5",
    latitude: 10.7625,
    longitude: 106.7060,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Bún Đậu Mắm Tôm Phố Cổ",
        description: "Bún Đậu Mắm Tôm Phố Cổ mang trọn vẹn tinh hoa ẩm thực Hà Nội vào giữa lòng Quận 4. Điểm nhấn của quán chính là chén mắm tôm được pha chế theo công thức riêng, có vị đậm đà, thơm nồng đặc trưng mà không quá gắt, làm hài lòng cả những thực khách khó tính nhất.",
        history: "Quán được thành lập bởi một gia đình gốc Hà Nội với mong muốn mang hương vị quê hương giới thiệu đến người dân Sài Gòn, góp phần làm đa dạng thêm bản đồ ẩm thực Vĩnh Khánh.",
        culture: "Sự hiện diện của quán bún đậu này minh chứng cho sự giao thoa văn hóa ẩm thực Bắc - Nam, nơi những món ăn truyền thống được đón nhận nồng nhiệt ở mọi miền đất nước.",
        specialties: ["Mẹt bún đậu đầy đủ (đậu, thịt luộc, chả cốm, nem chua)", "Lòng lợn luộc", "Nước sấu đá"],
        openingHours: "10:00 - 22:00",
        priceRange: "40.000đ - 120.000đ",
        transcript: "Hãy cùng thưởng thức bún đậu mắm tôm chuẩn vị Hà Nội ngay tại Quận 4. Một mẹt bún đậu đầy đủ với đậu hũ chiên giòn tan, chả cốm dẻo thơm và mắm tôm đậm đà sẽ đưa bạn đến với không gian của những con phố cổ Hà Nội. Đừng quên gọi thêm một ly nước sấu đá chua ngọt để bữa ăn thêm phần trọn vẹn nhé."
      },
      en: {
        name: "Old Quarter Vermicelli with Shrimp Paste",
        description: "Old Quarter Vermicelli with Shrimp Paste brings the full essence of Hanoi cuisine to the heart of District 4. The highlight of the restaurant is the shrimp paste bowl prepared according to a private recipe, with a rich, characteristic aroma that is not too harsh, satisfying even the most demanding diners.",
        history: "The restaurant was founded by a family originally from Hanoi with the desire to introduce their hometown flavor to Saigon people, contributing to diversifying the Vinh Khanh culinary map.",
        culture: "The presence of this vermicelli shop proves the intersection of Northern and Southern culinary cultures, where traditional dishes are warmly received in all parts of the country.",
        specialties: ["Full vermicelli tray (tofu, boiled meat, green rice cake, fermented pork)", "Boiled pork offal", "Iced dracontomelon juice"],
        openingHours: "10:00 AM - 10:00 PM",
        priceRange: "$2 - $6",
        transcript: "Let's enjoy standard Hanoi-style vermicelli with shrimp paste right in District 4. A full tray with crispy fried tofu, chewy green rice cake, and rich shrimp paste will take you to the space of Hanoi's old quarters. Don't forget to order a sweet and sour iced dracontomelon juice to make the meal more complete."
      }
    }
  },
  {
    id: "6",
    latitude: 10.7608,
    longitude: 106.7045,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Mì Gia Cát",
        description: "Tiệm mì Tàu lâu đời với sợi mì tươi làm thủ công và nước dùng hầm xương thanh ngọt.",
        history: "Gia đình người Hoa định cư tại đây và truyền nghề qua 3 thế hệ.",
        culture: "Góc nhỏ yên tĩnh giữa phố ẩm thực ồn ào, mang đậm nét hoài cổ.",
        specialties: ["Mì vịt tiềm", "Hủ tiếu mì khô"],
        openingHours: "06:00 - 13:00, 16:00 - 21:00",
        priceRange: "45.000đ - 80.000đ",
        transcript: "Mì Gia Cát mang đến hương vị mì Tàu truyền thống với sợi mì tươi dai ngon được làm thủ công mỗi ngày. Nước dùng vịt tiềm đậm đà, thơm mùi thảo mộc sẽ đưa bạn vào một hành trình ẩm thực hoài cổ. Đây là điểm dừng chân lý tưởng cho những ai yêu thích nét văn hóa ẩm thực Trung Hoa."
      },
      en: {
        name: "Gia Cat Noodles",
        description: "Long-standing Chinese noodle shop with handmade fresh noodles and sweet bone broth.",
        history: "A Chinese family settled here and passed down the trade through 3 generations.",
        culture: "A quiet small corner in the noisy food street, with a nostalgic feel.",
        specialties: ["Stewed duck noodles", "Dry noodle soup"],
        openingHours: "6:00 AM - 1:00 PM, 4:00 PM - 9:00 PM",
        priceRange: "$2 - $4",
        transcript: "Gia Cat Noodles brings traditional Chinese noodle flavor with chewy fresh noodles handmade every day. The rich stewed duck broth, fragrant with herbs, will take you on a nostalgic culinary journey. This is an ideal stop for those who love Chinese culinary culture."
      }
    }
  },
  {
    id: "7",
    latitude: 10.7628,
    longitude: 106.7065,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Cơm Gà Thượng Hải",
        description: "Cơm gà xối mỡ giòn rụm, hạt cơm vàng óng ánh, ăn kèm dưa chua và nước sốt đặc biệt.",
        history: "Bắt đầu từ một tiệm nhỏ, nay đã mở rộng thành nhà hàng khang trang.",
        culture: "Món ăn nhanh gọn nhưng đầy đủ dinh dưỡng cho người dân lao động.",
        specialties: ["Cơm gà xối mỡ", "Canh rong biển"],
        openingHours: "10:30 - 21:30",
        priceRange: "40.000đ - 65.000đ",
        transcript: "Cơm Gà Thượng Hải nổi tiếng với phần da gà giòn tan và thịt gà mềm ngọt. Từng hạt cơm được chiên vàng đều, tơi xốp, ăn cùng nước sốt đậm đà tạo nên một bữa ăn hoàn hảo. Một món ăn đơn giản nhưng chứa đựng sự tinh tế trong cách chế biến của người đầu bếp."
      },
      en: {
        name: "Shanghai Chicken Rice",
        description: "Crispy fried chicken rice, golden rice grains, served with pickles and special sauce.",
        history: "Started from a small shop, now expanded into a spacious restaurant.",
        culture: "Quick but nutritious meal for working people.",
        specialties: ["Crispy fried chicken rice", "Seaweed soup"],
        openingHours: "10:30 AM - 9:30 PM",
        priceRange: "$2 - $3",
        transcript: "Shanghai Chicken Rice is famous for its crispy chicken skin and tender sweet chicken meat. Each grain of rice is fried golden brown, fluffy, eaten with rich sauce creating a perfect meal. A simple dish but containing sophistication in the chef's processing."
      }
    }
  },
  {
    id: "8",
    latitude: 10.7605,
    longitude: 106.7042,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Pizza 4P's Vĩnh Khánh",
        description: "Phiên bản 'street food' của thương hiệu Pizza nổi tiếng, phục vụ các loại pizza nướng củi.",
        history: "Chi nhánh đặc biệt kết hợp giữa phong cách sang trọng và không gian đường phố.",
        culture: "Sự hiện đại hóa của khu phố ẩm thực truyền thống.",
        specialties: ["Pizza 4 phô mai", "Mì Ý cua"],
        openingHours: "11:00 - 22:30",
        priceRange: "150.000đ - 400.000đ",
        transcript: "Trải nghiệm sự kết hợp độc đáo giữa ẩm thực Ý và phong cách đường phố Sài Gòn tại Pizza 4P's Vĩnh Khánh. Những chiếc pizza nướng củi nóng hổi với phô mai tự làm béo ngậy sẽ mang đến cho bạn một cảm nhận hoàn toàn mới lạ giữa lòng khu phố ẩm thực truyền thống này."
      },
      en: {
        name: "Pizza 4P's Vinh Khanh",
        description: "The 'street food' version of the famous Pizza brand, serving wood-fired pizzas.",
        history: "A special branch combining luxury style and street space.",
        culture: "Modernization of the traditional food street.",
        specialties: ["4 cheese pizza", "Crab pasta"],
        openingHours: "11:00 AM - 10:30 PM",
        priceRange: "$7 - $18",
        transcript: "Experience the unique combination of Italian cuisine and Saigon street style at Pizza 4P's Vinh Khanh. Hot wood-fired pizzas with rich homemade cheese will bring you a completely new feeling in the heart of this traditional food street."
      }
    }
  },
  {
    id: "9",
    latitude: 10.7632,
    longitude: 106.7068,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Bánh Xèo Mười Xiềm",
        description: "Bánh xèo miền Tây khổng lồ với nhân tôm thịt, giá đỗ và rau rừng tươi ngon.",
        history: "Thương hiệu bánh xèo nổi tiếng từ Cần Thơ mang lên Sài Gòn.",
        culture: "Đậm đà hương vị quê hương miền Tây sông nước.",
        specialties: ["Bánh xèo đặc biệt", "Bánh khọt"],
        openingHours: "09:00 - 21:00",
        priceRange: "50.000đ - 120.000đ",
        transcript: "Bánh Xèo Mười Xiềm mang hương vị miền Tây sông nước đến với thực khách. Chiếc bánh xèo vàng ươm, giòn rụm, gói ghém bên trong là nhân tôm thịt đậm đà và các loại rau rừng tươi mát. Hãy cùng thưởng thức và cảm nhận sự hào sảng của con người miền Tây qua từng miếng bánh nhé."
      },
      en: {
        name: "Muoi Xiem Savory Pancake",
        description: "Giant Western-style savory pancake with shrimp, meat, bean sprouts, and fresh wild vegetables.",
        history: "Famous savory pancake brand from Can Tho brought to Saigon.",
        culture: "Rich flavor of the Western river homeland.",
        specialties: ["Special savory pancake", "Mini savory pancakes"],
        openingHours: "9:00 AM - 9:00 PM",
        priceRange: "$2 - $5",
        transcript: "Muoi Xiem Savory Pancake brings the flavor of the Western river region to diners. The golden, crispy pancake, wrapped inside with rich shrimp and meat filling and fresh wild vegetables. Let's enjoy and feel the generosity of Western people through each piece of cake."
      }
    }
  },
  {
    id: "10",
    latitude: 10.7602,
    longitude: 106.7039,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Nướng Ngói số 1",
        description: "Trải nghiệm nướng thịt trên ngói độc đáo, giữ được độ ngọt của thịt và không bị cháy.",
        history: "Một trong những quán tiên phong phong cách nướng ngói tại Quận 4.",
        culture: "Không gian mở, thích hợp cho các buổi tụ tập bạn bè đông đúc.",
        specialties: ["Vú heo nướng chao", "Bò nướng ngói"],
        openingHours: "16:00 - 23:00",
        priceRange: "80.000đ - 200.000đ",
        transcript: "Nướng Ngói số 1 mang đến một phong cách ẩm thực đường phố độc đáo. Thịt được nướng trên những viên ngói đỏ rực, giúp giữ trọn vẹn nước ngọt và hương vị tự nhiên mà không lo bị cháy khét. Đây là địa điểm lý tưởng để cùng bạn bè nhâm nhi và trò chuyện trong không khí nhộn nhịp của phố phường."
      },
      en: {
        name: "Tile Grill No. 1",
        description: "Unique experience of grilling meat on tiles, keeping the sweetness of the meat and not burning.",
        history: "One of the pioneers of tile grilling style in District 4.",
        culture: "Open space, suitable for large gatherings of friends.",
        specialties: ["Grilled pork breast with fermented bean curd", "Grilled beef on tiles"],
        openingHours: "4:00 PM - 11:00 PM",
        priceRange: "$4 - $9",
        transcript: "Tile Grill No. 1 brings a unique street food style. Meat is grilled on glowing red tiles, helping to keep the full juice and natural flavor without worrying about burning. This is an ideal place to sip and chat with friends in the bustling atmosphere of the streets."
      }
    }
  },
  {
    id: "11",
    latitude: 10.7635,
    longitude: 106.7072,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1562601579-599dec554e8d?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Chè Thái Ý Phương",
        description: "Món tráng miệng nổi tiếng với sầu riêng tươi, các loại thạch và nước cốt dừa béo ngậy.",
        history: "Cửa hàng chè Thái đầu tiên và nổi tiếng nhất tại khu vực này.",
        culture: "Điểm dừng chân ngọt ngào sau khi thưởng thức các món hải sản mặn.",
        specialties: ["Chè Thái sầu riêng", "Rau câu trái dừa"],
        openingHours: "10:00 - 23:00",
        priceRange: "25.000đ - 50.000đ",
        transcript: "Kết thúc hành trình ẩm thực của bạn bằng một ly Chè Thái Ý Phương ngọt ngào. Với hương thơm nồng nàn của sầu riêng tươi, vị béo của nước cốt dừa và sự thanh mát của các loại thạch, món chè này đã trở thành huyền thoại trên đường Vĩnh Khánh. Một trải nghiệm ngọt ngào khó quên đang chờ bạn."
      },
      en: {
        name: "Y Phuong Thai Sweet Soup",
        description: "Famous dessert with fresh durian, various jellies, and rich coconut milk.",
        history: "The first and most famous Thai sweet soup shop in this area.",
        culture: "A sweet stop after enjoying salty seafood dishes.",
        specialties: ["Thai sweet soup with durian", "Coconut jelly"],
        openingHours: "10:00 AM - 11:00 PM",
        priceRange: "$1 - $2",
        transcript: "End your culinary journey with a sweet cup of Y Phuong Thai Sweet Soup. With the intense aroma of fresh durian, the richness of coconut milk, and the coolness of jellies, this sweet soup has become a legend on Vinh Khanh Street. An unforgettable sweet experience awaits you."
      }
    }
  },
  {
    id: "12",
    latitude: 10.7599,
    longitude: 106.7036,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Beer Club Vĩnh Khánh",
        description: "Nơi thưởng thức các loại bia thủ công và nhạc sống sôi động hàng đêm.",
        history: "Được cải tạo từ một nhà kho cũ, mang phong cách industrial hiện đại.",
        culture: "Cuộc sống về đêm sôi động của giới trẻ Sài Thành.",
        specialties: ["Bia thủ công", "Cánh gà chiên nước mắm"],
        openingHours: "18:00 - 02:00",
        priceRange: "100.000đ - 500.000đ",
        transcript: "Hòa mình vào không khí sôi động tại Beer Club Vĩnh Khánh. Thưởng thức những ly bia thủ công mát lạnh trong không gian âm nhạc sống động và hiện đại. Đây là nơi tuyệt vời để xả stress và tận hưởng cuộc sống về đêm rực rỡ của Sài Gòn cùng bạn bè."
      },
      en: {
        name: "Vinh Khanh Beer Club",
        description: "A place to enjoy craft beers and vibrant live music every night.",
        history: "Renovated from an old warehouse, with a modern industrial style.",
        culture: "Vibrant nightlife of Saigon youth.",
        specialties: ["Craft beer", "Fried chicken wings with fish sauce"],
        openingHours: "6:00 PM - 2:00 AM",
        priceRange: "$5 - $22",
        transcript: "Immerse yourself in the vibrant atmosphere at Vinh Khanh Beer Club. Enjoy cold craft beers in a lively and modern music space. This is a great place to de-stress and enjoy the brilliant nightlife of Saigon with friends."
      }
    }
  },
  {
    id: "13",
    latitude: 10.7638,
    longitude: 106.7075,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Dim Sum Tiến Phát",
        description: "Các món điểm tâm Hồng Kông được chế biến cầu kỳ, phục vụ từ sáng sớm.",
        history: "Tiệm điểm tâm lâu đời, là địa chỉ ăn sáng quen thuộc của người dân Quận 4.",
        culture: "Nét văn hóa ăn sáng thong thả của người Hoa.",
        specialties: ["Há cảo tôm", "Xíu mại gạch cua"],
        openingHours: "06:00 - 12:00",
        priceRange: "40.000đ - 150.000đ",
        transcript: "Bắt đầu ngày mới đầy năng lượng với Dim Sum Tiến Phát. Những xửng há cảo, xíu mại nóng hổi, nghi ngút khói mang đậm hương vị truyền thống Hồng Kông. Sự tinh tế trong từng miếng bánh sẽ mang đến cho bạn một buổi sáng thật thong thả và ngon miệng."
      },
      en: {
        name: "Tien Phat Dim Sum",
        description: "Elaborately prepared Hong Kong dim sum dishes, served from early morning.",
        history: "Long-standing dim sum shop, a familiar breakfast address for District 4 people.",
        culture: "The leisurely breakfast culture of Chinese people.",
        specialties: ["Shrimp dumplings", "Crab roe shumai"],
        openingHours: "6:00 AM - 12:00 PM",
        priceRange: "$2 - $7",
        transcript: "Start your day full of energy with Tien Phat Dim Sum. Steaming hot baskets of shrimp dumplings and shumai carry traditional Hong Kong flavors. The sophistication in each piece of cake will bring you a very leisurely and delicious morning."
      }
    }
  },
  {
    id: "14",
    latitude: 10.7596,
    longitude: 106.7033,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Phá Lấu Cô Thảo",
        description: "Chén phá lấu nóng hổi, nước dùng béo ngậy cốt dừa, ăn kèm bánh mì giòn.",
        history: "Hơn 20 năm gắn bó với con hẻm nhỏ trên đường Vĩnh Khánh.",
        culture: "Món ăn vặt kinh điển của học sinh, sinh viên Sài Gòn.",
        specialties: ["Phá lấu bò", "Khô bò đen"],
        openingHours: "13:00 - 22:00",
        priceRange: "25.000đ - 45.000đ",
        transcript: "Phá Lấu Cô Thảo là một phần ký ức của biết bao thế hệ người dân Quận 4. Chén phá lấu đậm đà, béo ngậy vị nước cốt dừa, chấm cùng miếng bánh mì giòn tan là trải nghiệm ẩm thực đường phố đích thực. Hãy thử và cảm nhận nét bình dị nhưng đầy quyến rũ này nhé."
      },
      en: {
        name: "Co Thao Braised Offal",
        description: "Hot bowl of braised offal, rich coconut milk broth, served with crispy bread.",
        history: "More than 20 years attached to a small alley on Vinh Khanh street.",
        culture: "Classic snack of Saigon students.",
        specialties: ["Braised beef offal", "Black dried beef"],
        openingHours: "1:00 PM - 10:00 PM",
        priceRange: "$1 - $2",
        transcript: "Co Thao Braised Offal is a part of the memory of many generations of District 4 people. The rich bowl of braised offal, fatty with coconut milk, dipped with a piece of crispy bread is an authentic street food experience. Try and feel this simple but charming feature."
      }
    }
  },
  {
    id: "15",
    latitude: 10.7641,
    longitude: 106.7078,
    radius: 20,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Bánh Mì Huỳnh Hoa (Chi nhánh)",
        description: "Ổ bánh mì đầy đặn với nhiều loại bơ, pate và thịt nguội đặc trưng.",
        history: "Chi nhánh mới của thương hiệu bánh mì nổi tiếng nhất Sài Gòn.",
        culture: "Biểu tượng ẩm thực đường phố Việt Nam.",
        specialties: ["Bánh mì đặc biệt"],
        openingHours: "14:00 - 23:00",
        priceRange: "58.000đ - 65.000đ",
        transcript: "Thưởng thức ổ bánh mì nổi tiếng nhất nhì Sài Gòn ngay tại Vĩnh Khánh. Bánh Mì Huỳnh Hoa với lớp pate béo ngậy, bơ thơm lừng và các loại thịt nguội chất lượng cao sẽ mang đến cho bạn một trải nghiệm ẩm thực đường phố đẳng cấp. Đừng quên chuẩn bị tinh thần cho một ổ bánh mì siêu to khổng lồ nhé!"
      },
      en: {
        name: "Huynh Hoa Baguette (Branch)",
        description: "Full baguette with many types of butter, pate, and characteristic cold cuts.",
        history: "New branch of the most famous baguette brand in Saigon.",
        culture: "Symbol of Vietnamese street food.",
        specialties: ["Special baguette"],
        openingHours: "2:00 PM - 11:00 PM",
        priceRange: "$2.5 - $3",
        transcript: "Enjoy one of the most famous baguettes in Saigon right at Vinh Khanh. Huynh Hoa Baguette with rich pate, fragrant butter, and high-quality cold cuts will bring you a high-class street food experience. Don't forget to prepare yourself for a super giant baguette!"
      }
    }
  },
  {
    id: "16",
    latitude: 10.7628,
    longitude: 106.7065,
    radius: 15,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Ốc Oanh Vĩnh Khánh",
        description: "Quán ốc nổi tiếng nhất nhì Sài Gòn với các món hải sản tươi sống và nước sốt đậm đà.",
        history: "Bắt đầu từ một quán nhỏ, Ốc Oanh đã trở thành biểu tượng của phố ẩm thực Vĩnh Khánh.",
        culture: "Nơi tụ họp của những tín đồ mê ốc vào mỗi tối cuối tuần.",
        specialties: ["Ốc hương trứng muối", "Càng ghẹ rang muối"],
        openingHours: "16:00 - 23:00",
        priceRange: "50.000đ - 200.000đ",
        tips: ["Nên thử ốc hương trứng muối", "Đi sớm để tránh đông đúc"],
        transcript: "Chào mừng bạn đến với Ốc Oanh, một trong những điểm dừng chân không thể bỏ qua tại phố ẩm thực Vĩnh Khánh. Tại đây, bạn sẽ được thưởng thức những món ốc tươi ngon nhất, được chế biến theo công thức gia truyền với nước sốt đậm đà, khó quên. Đặc biệt, món ốc hương sốt trứng muối là niềm tự hào của quán, với vị béo ngậy hòa quyện cùng thịt ốc giòn sần sật. Hãy cùng bạn bè tận hưởng không khí nhộn nhịp đặc trưng của Sài Gòn về đêm tại đây nhé!"
      },
      en: {
        name: "Oc Oanh Vinh Khanh",
        description: "One of the most famous snail restaurants in Saigon with fresh seafood and rich sauces.",
        history: "Starting as a small stall, Oc Oanh has become a symbol of Vinh Khanh food street.",
        culture: "A gathering place for snail lovers every weekend night.",
        specialties: ["Salted egg snails", "Roasted salt crab claws"],
        openingHours: "4:00 PM - 11:00 PM",
        priceRange: "$2 - $10",
        tips: ["Must try salted egg snails", "Go early to avoid crowds"],
        transcript: "Welcome to Oc Oanh, one of the must-visit spots on Vinh Khanh food street. Here, you will enjoy the freshest snails, prepared according to traditional recipes with rich, unforgettable sauces. In particular, the salted egg snail dish is the pride of the restaurant, with a rich flavor blending with crunchy snail meat. Enjoy the typical bustling atmosphere of Saigon at night with your friends here!"
      }
    }
  },
  {
    id: "17",
    latitude: 10.7630,
    longitude: 106.7068,
    radius: 15,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Bún Mắm Quận 4",
        description: "Hương vị miền Tây sông nước ngay giữa lòng Sài Gòn.",
        history: "Quán đã có thâm niên hơn 20 năm phục vụ thực khách.",
        culture: "Món ăn đặc trưng của người dân Nam Bộ.",
        specialties: ["Bún mắm đặc biệt", "Lẩu mắm"],
        openingHours: "15:00 - 22:00",
        priceRange: "45.000đ - 65.000đ",
        tips: ["Nước dùng rất đậm đà, nên ăn kèm nhiều rau sống."],
        transcript: "Nếu bạn là người yêu thích hương vị đậm đà của mắm miền Tây, thì Bún Mắm Quận 4 chính là thiên đường dành cho bạn. Với nước dùng được nấu từ mắm linh, mắm sặc hảo hạng, kết hợp cùng tôm, mực, heo quay và cà tím, mỗi tô bún mắm tại đây đều mang trọn tinh hoa ẩm thực sông nước. Đừng quên ăn kèm với các loại rau đặc trưng như rau đắng, bông súng để cảm nhận hết vị ngon dân dã mà tinh tế này."
      },
      en: {
        name: "District 4 Fish Noodle",
        description: "Mekong Delta flavor in the heart of Saigon.",
        history: "The restaurant has been serving diners for over 20 years.",
        culture: "A typical dish of Southern people.",
        specialties: ["Special fish noodle", "Fish hotpot"],
        openingHours: "3:00 PM - 10:00 PM",
        priceRange: "$2 - $3",
        tips: ["The broth is very rich, should be eaten with many raw vegetables."],
        transcript: "If you love the rich flavor of Mekong Delta fermented fish, then District 4 Fish Noodle is the paradise for you. With broth cooked from premium linh and sac fish, combined with shrimp, squid, roasted pork, and eggplant, each bowl of noodles here carries the essence of river cuisine. Don't forget to eat with typical vegetables like bitter herbs and water lilies to feel all this rustic yet sophisticated deliciousness."
      }
    }
  },
  {
    id: "18",
    latitude: 10.7632,
    longitude: 106.7070,
    radius: 15,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Phá Lấu Cô Thảo",
        description: "Món ăn vặt huyền thoại của giới trẻ Sài Gòn.",
        history: "Nổi tiếng từ những năm 90 với công thức nước dùng béo ngậy.",
        culture: "Gắn liền với ký ức tuổi thơ của nhiều thế hệ học sinh.",
        specialties: ["Phá lấu bò", "Phá lấu xào me"],
        openingHours: "14:00 - 22:00",
        priceRange: "25.000đ - 40.000đ",
        tips: ["Ăn kèm bánh mì giòn tan là tuyệt nhất."],
        transcript: "Phá lấu Cô Thảo là một trong những cái tên 'huyền thoại' khi nhắc đến ẩm thực Quận 4. Chén phá lấu nhỏ xinh nhưng chứa đựng hương vị béo ngậy của nước cốt dừa, vị thơm của ngũ vị hương và độ giòn dai của lòng bò được làm sạch kỹ lưỡng. Chấm một miếng bánh mì giòn rụm vào nước dùng sánh mịn, bạn sẽ hiểu vì sao món ăn này lại có sức hút mãnh liệt với giới trẻ Sài Gòn đến vậy qua bao thập kỷ."
      },
      en: {
        name: "Co Thao Offal Stew",
        description: "Legendary snack of Saigon youth.",
        history: "Famous since the 90s with a rich broth recipe.",
        culture: "Associated with the childhood memories of many generations of students.",
        specialties: ["Beef offal stew", "Tamarind stir-fried offal"],
        openingHours: "2:00 PM - 10:00 PM",
        priceRange: "$1 - $2",
        tips: ["Eating with crispy bread is the best."],
        transcript: "Co Thao Offal Stew is one of the 'legendary' names when mentioning District 4 cuisine. The small bowl of stew contains the rich flavor of coconut milk, the aroma of five-spice powder, and the chewiness of carefully cleaned beef offal. Dipping a piece of crispy bread into the smooth broth, you will understand why this dish has such a strong attraction for Saigon youth over many decades."
      }
    }
  },
  {
    id: "19",
    latitude: 10.7635,
    longitude: 106.7073,
    radius: 15,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Súp Cua Hạnh",
        description: "Món súp cua nóng hổi, đầy ắp topping.",
        history: "Quán súp cua quen thuộc của người dân khu vực Vĩnh Khánh.",
        culture: "Món ăn nhẹ lý tưởng cho những buổi chiều tối se lạnh.",
        specialties: ["Súp cua óc heo", "Súp cua trứng bắc thảo"],
        openingHours: "16:00 - 22:30",
        priceRange: "20.000đ - 45.000đ",
        tips: ["Thêm một chút sa tế cay nồng để tăng hương vị."],
        transcript: "Súp Cua Hạnh là điểm đến lý tưởng cho những ai muốn tìm kiếm một món ăn nhẹ nhàng nhưng vẫn đầy đủ dinh dưỡng. Chén súp cua tại đây luôn nóng hổi, đặc sánh với thịt cua tươi, trứng cút, bắp và đặc biệt là óc heo béo ngậy hoặc trứng bắc thảo bùi bùi. Một chút ngò rí thơm nồng và tiêu xay sẽ làm dậy lên hương vị thanh tao của món súp, giúp bạn xua tan mệt mỏi sau một ngày dài khám phá phố phường."
      },
      en: {
        name: "Hanh Crab Soup",
        description: "Hot crab soup, full of toppings.",
        history: "Familiar crab soup shop for residents in Vinh Khanh area.",
        culture: "Ideal snack for chilly late afternoons.",
        specialties: ["Brain crab soup", "Century egg crab soup"],
        openingHours: "4:00 PM - 10:30 PM",
        priceRange: "$1 - $2",
        tips: ["Add a little spicy satay to enhance the flavor."],
        transcript: "Hanh Crab Soup is an ideal destination for those looking for a light but nutritious dish. The bowl of crab soup here is always hot, thick with fresh crab meat, quail eggs, corn, and especially rich pig brain or buttery century eggs. A little fragrant cilantro and ground pepper will awaken the elegant flavor of the soup, helping you dispel fatigue after a long day of exploring the streets."
      }
    }
  },
  {
    id: "20",
    latitude: 10.7638,
    longitude: 106.7075,
    radius: 15,
    type: "FOOD",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
    content: {
      vi: {
        name: "Chè Hà Trâm",
        description: "Thế giới chè đa dạng với các món chè truyền thống và hiện đại.",
        history: "Quán chè nổi tiếng nhất khu vực với hơn 30 loại chè khác nhau.",
        culture: "Nét ngọt ngào kết thúc hành trình ẩm thực Vĩnh Khánh.",
        specialties: ["Chè thái", "Chè khúc bạch"],
        openingHours: "15:00 - 23:00",
        priceRange: "15.000đ - 35.000đ",
        tips: ["Chè Thái ở đây rất thơm mùi sầu riêng, nếu bạn là fan của sầu riêng thì không nên bỏ qua."],
        transcript: "Để kết thúc hành trình khám phá ẩm thực Vĩnh Khánh một cách trọn vẹn, không gì tuyệt vời hơn là ghé qua Chè Hà Trâm. Tại đây, bạn sẽ bị choáng ngợp bởi thực đơn phong phú từ các món chè truyền thống như chè đậu xanh, chè bưởi đến các món hiện đại như chè Thái sầu riêng hay chè khúc bạch thanh mát. Mỗi ly chè đều được chăm chút kỹ lưỡng về hương vị và màu sắc, mang đến vị ngọt thanh tao, giúp bạn cân bằng lại vị giác sau khi thưởng thức các món hải sản đậm đà."
      },
      en: {
        name: "Ha Tram Sweet Soup",
        description: "Diverse world of sweet soup with traditional and modern dishes.",
        history: "The most famous sweet soup shop in the area with over 30 different types.",
        culture: "The sweet touch to end the Vinh Khanh culinary journey.",
        specialties: ["Thai sweet soup", "Khuc bach sweet soup"],
        openingHours: "3:00 PM - 11:00 PM",
        priceRange: "$0.7 - $1.5",
        tips: ["Thai sweet soup here has a very strong durian smell, if you are a fan of durian, you should not miss it."],
        transcript: "To end your Vinh Khanh culinary exploration journey perfectly, there is nothing better than visiting Ha Tram Sweet Soup. Here, you will be overwhelmed by the rich menu from traditional sweet soups like mung bean and grapefruit sweet soup to modern dishes like durian Thai sweet soup or refreshing khuc bach sweet soup. Each glass of sweet soup is carefully prepared in flavor and color, bringing an elegant sweetness, helping you rebalance your taste buds after enjoying rich seafood dishes."
      }
    }
  }
];

export const MOCK_TOURS: Tour[] = [
  {
    id: "1",
    name: "Hành Trình Di Sản",
    description: "Khám phá các điểm di tích quan trọng nhất",
    duration: 120,
    poiIds: ["1", "2"],
    image: "https://picsum.photos/seed/heritage/400/300",
    createdAt: new Date().toISOString(),
  },
];

export const SUGGESTED_ROUTES: RouteType[] = [
  {
    id: "r1",
    type: "food",
    name: { vi: "Lộ trình Ẩm thực Đêm", en: "Night Food Tour" },
    description: { vi: "Khám phá những món ăn đặc sắc nhất về đêm.", en: "Explore the best night dishes." },
    poiIds: ["1", "2"],
    duration: 120,
    difficulty: "easy",
    image: "https://picsum.photos/seed/foodtour/800/600"
  }
];

export const POI_TYPE_LABELS: Record<string, string> = {
  MAIN: "Điểm chính",
  WC: "Vệ sinh",
  TICKET: "Bán vé",
  PARKING: "Gửi xe",
  BOAT: "Bến thuyền",
  FOOD: "Quán ăn",
};

export const POI_TYPE_COLORS: Record<string, string> = {
  MAIN: "#10b981", // Emerald
  WC: "#f59e0b", // Amber
  TICKET: "#3b82f6", // Blue
  PARKING: "#6366f1", // Indigo
  BOAT: "#06b6d4", // Cyan
  FOOD: "#00c87b", // Theme Green
};
