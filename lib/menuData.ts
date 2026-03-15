export type MenuItem = {
  id: string
  name: string
  category: string
  subcategory?: string
  price: number
  priceIce?: number
  description?: string
  note?: string
}

export const menuData: MenuItem[] = [
  // ── COFFEE ──────────────────────────────────────────────
  { id: 'esp', name: 'Espresso', category: 'Minuman', subcategory: 'Coffee', price: 10000 },
  { id: 'ame-hot', name: 'Americano Hot', category: 'Minuman', subcategory: 'Coffee', price: 15000 },
  { id: 'ame-ice', name: 'Americano Ice', category: 'Minuman', subcategory: 'Coffee', price: 18000 },
  { id: 'latte-hot', name: 'Coffee Latte Hot', category: 'Minuman', subcategory: 'Coffee', price: 15000 },
  { id: 'latte-ice', name: 'Coffee Latte Ice', category: 'Minuman', subcategory: 'Coffee', price: 18000 },
  { id: 'cap-hot', name: 'Cappuccino Hot', category: 'Minuman', subcategory: 'Coffee', price: 15000 },
  { id: 'cap-ice', name: 'Cappuccino Ice', category: 'Minuman', subcategory: 'Coffee', price: 18000 },
  { id: 'moc-hot', name: 'Mochaccino Hot', category: 'Minuman', subcategory: 'Coffee', price: 15000 },
  { id: 'moc-ice', name: 'Mochaccino Ice', category: 'Minuman', subcategory: 'Coffee', price: 18000 },

  // ── COFFEE MANUAL BREW ──────────────────────────────────
  { id: 'tubruk', name: 'Tubruk', category: 'Minuman', subcategory: 'Manual Brew', price: 12000 },
  { id: 'tubruk-susu', name: 'Tubruk Susu', category: 'Minuman', subcategory: 'Manual Brew', price: 15000 },
  { id: 'tubruk-arabika', name: 'Tubruk Arabika', category: 'Minuman', subcategory: 'Manual Brew', price: 15000 },
  { id: 'viet-hot', name: 'Vietnam Drip Hot', category: 'Minuman', subcategory: 'Manual Brew', price: 15000 },
  { id: 'viet-ice', name: 'Vietnam Drip Ice', category: 'Minuman', subcategory: 'Manual Brew', price: 17000 },
  { id: 'v60-hot', name: 'V60 Hot', category: 'Minuman', subcategory: 'Manual Brew', price: 15000 },
  { id: 'v60-ice', name: 'V60 Ice', category: 'Minuman', subcategory: 'Manual Brew', price: 17000 },

  // ── NON COFFEE ──────────────────────────────────────────
  { id: 'taro-hot', name: 'Taro Hot', category: 'Minuman', subcategory: 'Non Coffee', price: 15000 },
  { id: 'taro-ice', name: 'Taro Ice', category: 'Minuman', subcategory: 'Non Coffee', price: 15000 },
  { id: 'redvelvet-hot', name: 'Red Velvet Hot', category: 'Minuman', subcategory: 'Non Coffee', price: 18000 },
  { id: 'redvelvet-ice', name: 'Red Velvet Ice', category: 'Minuman', subcategory: 'Non Coffee', price: 18000 },
  { id: 'matcha-hot', name: 'Matcha Hot', category: 'Minuman', subcategory: 'Non Coffee', price: 18000 },
  { id: 'matcha-ice', name: 'Matcha Ice', category: 'Minuman', subcategory: 'Non Coffee', price: 18000 },
  { id: 'choco-hot', name: 'Chocolate Hot', category: 'Minuman', subcategory: 'Non Coffee', price: 15000 },
  { id: 'choco-ice', name: 'Chocolate Ice', category: 'Minuman', subcategory: 'Non Coffee', price: 15000 },

  // ── SEHAT SERIES ────────────────────────────────────────
  { id: 'uwuh', name: 'Wedang Uwuh', category: 'Minuman', subcategory: 'Sehat Series', price: 15000 },
  { id: 'uwuh-susu', name: 'Wedang Uwuh Susu', category: 'Minuman', subcategory: 'Sehat Series', price: 15000 },
  { id: 'jahe', name: 'Jahe', category: 'Minuman', subcategory: 'Sehat Series', price: 10000 },
  { id: 'jahe-susu', name: 'Jahe Susu', category: 'Minuman', subcategory: 'Sehat Series', price: 12000 },
  { id: 'bajigur', name: 'Bajigur', category: 'Minuman', subcategory: 'Sehat Series', price: 15000 },

  // ── TEA SERIES ──────────────────────────────────────────
  { id: 'lychee-tea-hot', name: 'Lychee Tea Hot', category: 'Minuman', subcategory: 'Tea Series', price: 17000 },
  { id: 'lychee-tea-ice', name: 'Lychee Tea Ice', category: 'Minuman', subcategory: 'Tea Series', price: 17000 },
  { id: 'strawberry-tea-hot', name: 'Strawberry Tea Hot', category: 'Minuman', subcategory: 'Tea Series', price: 15000 },
  { id: 'strawberry-tea-ice', name: 'Strawberry Tea Ice', category: 'Minuman', subcategory: 'Tea Series', price: 15000 },
  { id: 'thai-tea-hot', name: 'Thai Tea Hot', category: 'Minuman', subcategory: 'Tea Series', price: 15000 },
  { id: 'thai-tea-ice', name: 'Thai Tea Ice', category: 'Minuman', subcategory: 'Tea Series', price: 15000 },
  { id: 'green-tea-hot', name: 'Green Tea Hot', category: 'Minuman', subcategory: 'Tea Series', price: 15000 },
  { id: 'green-tea-ice', name: 'Green Tea Ice', category: 'Minuman', subcategory: 'Tea Series', price: 15000 },

  // ── YAKULT SERIES ───────────────────────────────────────
  { id: 'mango-yakult', name: 'Mango Yakult', category: 'Minuman', subcategory: 'Yakult Series', price: 15000 },
  { id: 'lemon-yakult', name: 'Lemon Yakult', category: 'Minuman', subcategory: 'Yakult Series', price: 15000 },
  { id: 'avocado-yakult', name: 'Avocado Yakult', category: 'Minuman', subcategory: 'Yakult Series', price: 15000 },

  // ── SPARKLING ───────────────────────────────────────────
  { id: 'butterfly-pea', name: 'Butterfly Pea', category: 'Minuman', subcategory: 'Sparkling', price: 18000, description: 'Butterfly pea & blueberry' },
  { id: 'sunset', name: 'Sunset', category: 'Minuman', subcategory: 'Sparkling', price: 15000, description: 'Lime & mango' },
  { id: 'orange-squash', name: 'Orange Squash', category: 'Minuman', subcategory: 'Sparkling', price: 15000, description: 'Orange & lime' },
  { id: 'strawberry-squash', name: 'Strawberry Squash', category: 'Minuman', subcategory: 'Sparkling', price: 18000 },
  { id: 'virgin-mojito', name: 'Virgin Mojito', category: 'Minuman', subcategory: 'Sparkling', price: 15000, description: 'Mint & lime' },

  // ── KOPSU ───────────────────────────────────────────────
  { id: 'kopsu-hot', name: 'Kopsu Tebunan Hot', category: 'Minuman', subcategory: 'Kopsu', price: 18000 },
  { id: 'kopsu-ice', name: 'Kopsu Tebunan Ice', category: 'Minuman', subcategory: 'Kopsu', price: 18000 },
  { id: 'kopsu-regal', name: 'Kopsu Regal', category: 'Minuman', subcategory: 'Kopsu', price: 20000 },
  { id: 'kopsu-alpukat', name: 'Kopsu Alpukat', category: 'Minuman', subcategory: 'Kopsu', price: 18000 },
  { id: 'kopsu-hazelnut', name: 'Kopsu Hazelnut', category: 'Minuman', subcategory: 'Kopsu', price: 18000 },

  // ── SIGNATURE BLEND ─────────────────────────────────────
  { id: 'choco-freeze', name: 'Choco Freeze', category: 'Minuman', subcategory: 'Signature Blend', price: 25000, description: 'Chocolate blend, wafer stick, vanilla ice cream' },
  { id: 'lotus-biscoff', name: 'Lotus Biscoff', category: 'Minuman', subcategory: 'Signature Blend', price: 22000, description: 'Milk blend, lotus biscoff' },
  { id: 'happy-popcorn', name: 'Happy Pop Corn', category: 'Minuman', subcategory: 'Signature Blend', price: 25000, description: 'Caramel syrup, pop corn, whipped cream' },
  { id: 'cookies-cream', name: 'Cookies Cream', category: 'Minuman', subcategory: 'Signature Blend', price: 25000, description: 'Oreo blend, whipped cream' },
  { id: 'berry-berry', name: 'Berry-Berry', category: 'Minuman', subcategory: 'Signature Blend', price: 22000, description: 'Strawberry blend, whipped cream, strawberry sauce' },

  // ── LATTE ───────────────────────────────────────────────
  { id: 'latte-berry', name: 'Latte Berry', category: 'Minuman', subcategory: 'Latte', price: 20000, description: 'Strawberry latte, vanilla ice cream' },
  { id: 'latte-gandis', name: 'Latte Gandis', category: 'Minuman', subcategory: 'Latte', price: 18000, description: 'Caramel latte, rum, macchiato' },
  { id: 'latte-marry', name: 'Latte Marry', category: 'Minuman', subcategory: 'Latte', price: 20000, description: 'Butterscotch latte, regal' },
  { id: 'latte-shaken', name: 'Shaken Cream', category: 'Minuman', subcategory: 'Latte', price: 18000, description: 'Espresso, vanilla flavour' },
  { id: 'latte-pandani', name: 'Pandani', category: 'Minuman', subcategory: 'Latte', price: 18000, description: 'Espresso, pandan taste' },

  // ── FRAPPE ──────────────────────────────────────────────
  { id: 'frappe-choco', name: 'Frappe Choco Signature', category: 'Minuman', subcategory: 'Frappe', price: 22000 },
  { id: 'frappe-strawberry', name: 'Frappe Strawberry', category: 'Minuman', subcategory: 'Frappe', price: 22000 },
  { id: 'frappe-matcha', name: 'Frappe Matcha', category: 'Minuman', subcategory: 'Frappe', price: 22000 },

  // ── SMOOTHIES ───────────────────────────────────────────
  { id: 'smoothie-mango', name: 'Mango Smoothies', category: 'Minuman', subcategory: 'Smoothies', price: 17000 },
  { id: 'smoothie-strawberry', name: 'Strawberry Smoothies', category: 'Minuman', subcategory: 'Smoothies', price: 17000 },
  { id: 'smoothie-dragon', name: 'Dragon Smoothies', category: 'Minuman', subcategory: 'Smoothies', price: 17000 },

  // ── JUICE & DRINKS ──────────────────────────────────────
  { id: 'juice-alpukat', name: 'Juice Alpukat', category: 'Minuman', subcategory: 'Juice & Drinks', price: 12000 },
  { id: 'juice-mangga', name: 'Juice Mangga', category: 'Minuman', subcategory: 'Juice & Drinks', price: 12000 },
  { id: 'juice-jambu', name: 'Juice Jambu', category: 'Minuman', subcategory: 'Juice & Drinks', price: 12000 },
  { id: 'juice-melon', name: 'Juice Melon', category: 'Minuman', subcategory: 'Juice & Drinks', price: 12000 },
  { id: 'juice-buah-naga', name: 'Juice Buah Naga', category: 'Minuman', subcategory: 'Juice & Drinks', price: 12000 },
  { id: 'juice-tape', name: 'Juice Tape', category: 'Minuman', subcategory: 'Juice & Drinks', price: 12000 },
  { id: 'juice-mix', name: 'Juice Mix Tomat & Wortel', category: 'Minuman', subcategory: 'Juice & Drinks', price: 12000 },
  { id: 'juice-jeruk', name: 'Juice Jeruk', category: 'Minuman', subcategory: 'Juice & Drinks', price: 10000 },
  { id: 'lemon-tea-ice', name: 'Lemon Tea Ice', category: 'Minuman', subcategory: 'Juice & Drinks', price: 12000 },
  { id: 'lemon-tea-hot', name: 'Lemon Tea Hot', category: 'Minuman', subcategory: 'Juice & Drinks', price: 12000 },
  { id: 'jeruk-ice', name: 'Jeruk Ice', category: 'Minuman', subcategory: 'Juice & Drinks', price: 6000 },
  { id: 'jeruk-hot', name: 'Jeruk Hot', category: 'Minuman', subcategory: 'Juice & Drinks', price: 6000 },
  { id: 'teh-ice', name: 'Teh Ice', category: 'Minuman', subcategory: 'Juice & Drinks', price: 5000 },
  { id: 'teh-hot', name: 'Teh Hot', category: 'Minuman', subcategory: 'Juice & Drinks', price: 5000 },

  // ── SIGNATURE MAKANAN ───────────────────────────────────
  { id: 'pecak-belut', name: 'Pecak Belut + Nasi', category: 'Makanan', subcategory: 'Signature', price: 35000, description: 'Belut asap, kuah santan khas Tebunan' },
  { id: 'swike-ayam', name: 'Swike Ayam', category: 'Makanan', subcategory: 'Signature', price: 30000, description: 'Ayam rica, bumbu taoco' },
  { id: 'pecak-ayam', name: 'Pecak Ayam Jawa + Nasi', category: 'Makanan', subcategory: 'Signature', price: 30000, description: 'Ayam panggang, kuah santan khas Tebunan' },
  { id: 'bebek-rempah', name: 'Bebek Bumbu Rempah', category: 'Makanan', subcategory: 'Signature', price: 35000, description: 'Bebek goreng, bumbu rempah khas Tebunan' },
  { id: 'ayam-rempah', name: 'Ayam Bumbu Rempah', category: 'Makanan', subcategory: 'Signature', price: 35000, description: 'Ayam goreng, bumbu rempah khas Tebunan' },
  { id: 'ayam-jawa-kremes', name: 'Ayam Jawa Kremes', category: 'Makanan', subcategory: 'Signature', price: 30000, description: 'Ayam goreng, kremesan khas Tebunan' },
  { id: 'ayam-penyet-jawa', name: 'Ayam Penyet Jawa', category: 'Makanan', subcategory: 'Signature', price: 30000, description: 'Ayam penyet, bumbu khas Tebunan' },
  { id: 'ayam-jawa-bakar', name: 'Ayam Jawa Bakar', category: 'Makanan', subcategory: 'Signature', price: 30000, description: 'Ayam bakar, bumbu khas Tebunan' },
  { id: 'bebek-goreng-kremes', name: 'Bebek Goreng Kremes', category: 'Makanan', subcategory: 'Signature', price: 35000, description: 'Bebek goreng, kremesan khas Tebunan' },

  // ── SEDEPAN NUSANTARA ────────────────────────────────────
  { id: 'sedepan-ayam', name: 'Sedepan Ayam Jawa Kremes', category: 'Makanan', subcategory: 'Sedepan Nusantara', price: 35000, description: 'Nasi + lalapan + ikan asin + tempe tahu + ayam jawa kremes' },
  { id: 'sedepan-telur', name: 'Sedepan Telur Krispi', category: 'Makanan', subcategory: 'Sedepan Nusantara', price: 25000, description: 'Nasi + lalapan + ikan asin + tempe tahu + telur krispi' },
  { id: 'sedepan-nila', name: 'Sedepan Nila Kremes/Bakar', category: 'Makanan', subcategory: 'Sedepan Nusantara', price: 35000, description: 'Nasi + lalapan + ikan asin + tempe tahu + ikan nila' },
  { id: 'sedepan-wader', name: 'Sedepan Wader', category: 'Makanan', subcategory: 'Sedepan Nusantara', price: 35000, description: 'Nasi + lalapan + ikan asin + tempe tahu + ikan wader' },
  { id: 'sedepan-polos', name: 'Sedepan Polos', category: 'Makanan', subcategory: 'Sedepan Nusantara', price: 18000, description: 'Nasi + lalapan + ikan asin + tempe tahu' },
  { id: 'cah-kangkung', name: 'Cah Kangkung', category: 'Makanan', subcategory: 'Sedepan Nusantara', price: 12000 },
  { id: 'cah-tauge', name: 'Cah Tauge', category: 'Makanan', subcategory: 'Sedepan Nusantara', price: 12000 },

  // ── BEEF AND CHICK ──────────────────────────────────────
  { id: 'iga-bakar', name: 'Iga Bakar', category: 'Makanan', subcategory: 'Beef & Chick', price: 40000, description: 'Iga bakar, lalapan, sambal, nasi' },
  { id: 'rawon-batok', name: 'Rawon Batok', category: 'Makanan', subcategory: 'Beef & Chick', price: 30000, description: 'Daging berkuah hitam, bumbu kluwek, telur, nasi' },
  { id: 'soto-betawi', name: 'Soto Betawi', category: 'Makanan', subcategory: 'Beef & Chick', price: 35000, description: 'Sop daging berkuah creamy, nasi' },
  { id: 'sop-iga', name: 'Sop Iga', category: 'Makanan', subcategory: 'Beef & Chick', price: 40000, description: 'Sop iga, kuah bening khas Tebunan, nasi' },
  { id: 'sop-ayam-jawa', name: 'Sop Ayam Jawa', category: 'Makanan', subcategory: 'Beef & Chick', price: 30000, description: 'Ayam jawa potong, kuah bening khas Tebunan, nasi' },
  { id: 'soto-daging', name: 'Soto Daging/Ayam', category: 'Makanan', subcategory: 'Beef & Chick', price: 20000, description: 'Soto daging berkuah seger, nasi' },

  // ── HEMAT MERAKYAT ──────────────────────────────────────
  { id: 'hemat-ayam-goreng', name: 'Ayam Goreng + Nasi', category: 'Makanan', subcategory: 'Hemat Merakyat', price: 18000 },
  { id: 'hemat-ayam-bakar', name: 'Ayam Bakar + Nasi', category: 'Makanan', subcategory: 'Hemat Merakyat', price: 18000 },
  { id: 'hemat-ayam-penyet', name: 'Ayam Penyet + Nasi', category: 'Makanan', subcategory: 'Hemat Merakyat', price: 18000 },
  { id: 'hemat-ayam-geprek', name: 'Ayam Geprek + Nasi', category: 'Makanan', subcategory: 'Hemat Merakyat', price: 18000, description: 'Pilihan: sambal matah / sambal bawang / sambal ijo' },
  { id: 'ikan-panggang-sambal', name: 'Ikan Panggang Sambal + Nasi', category: 'Makanan', subcategory: 'Hemat Merakyat', price: 18000 },
  { id: 'ikan-panggang-santan', name: 'Ikan Panggang Santan + Nasi', category: 'Makanan', subcategory: 'Hemat Merakyat', price: 18000 },

  // ── STEAK ───────────────────────────────────────────────
  { id: 'steak-grill-chicken', name: 'Grill Chicken Steak', category: 'Makanan', subcategory: 'Steak', price: 30000 },
  { id: 'steak-crispy-chicken', name: 'Chicken Steak Crispy', category: 'Makanan', subcategory: 'Steak', price: 25000 },
  { id: 'steak-ausie-sirloin-200', name: 'Ausie Grade A Sirloin 200gr', category: 'Makanan', subcategory: 'Steak', price: 75000 },
  { id: 'steak-ausie-sirloin-100', name: 'Ausie Grade A Sirloin 100gr', category: 'Makanan', subcategory: 'Steak', price: 40000 },
  { id: 'steak-lokal-sirloin-200', name: 'Lokal Sirloin 200gr', category: 'Makanan', subcategory: 'Steak', price: 65000 },
  { id: 'steak-lokal-sirloin-100', name: 'Lokal Sirloin 100gr', category: 'Makanan', subcategory: 'Steak', price: 35000 },
  { id: 'steak-lokal-tenderloin-200', name: 'Lokal Tenderloin 200gr', category: 'Makanan', subcategory: 'Steak', price: 65000 },
  { id: 'steak-lokal-tenderloin-100', name: 'Lokal Tenderloin 100gr', category: 'Makanan', subcategory: 'Steak', price: 40000 },
  { id: 'steak-meltique-200-tenderloin', name: 'Meltique 200gr Tenderloin', category: 'Makanan', subcategory: 'Steak', price: 80000 },
  { id: 'steak-meltique-200-ribeye', name: 'Meltique 200gr Rib Eye', category: 'Makanan', subcategory: 'Steak', price: 80000 },
  { id: 'steak-meltique-200-sirloin', name: 'Meltique 200gr Sirloin', category: 'Makanan', subcategory: 'Steak', price: 80000 },
  { id: 'steak-meltique-160-tenderloin', name: 'Meltique 160gr Tenderloin', category: 'Makanan', subcategory: 'Steak', price: 70000 },
  { id: 'steak-meltique-160-ribeye', name: 'Meltique 160gr Rib Eye', category: 'Makanan', subcategory: 'Steak', price: 70000 },
  { id: 'steak-meltique-160-sirloin', name: 'Meltique 160gr Sirloin', category: 'Makanan', subcategory: 'Steak', price: 70000 },

  // ── FISH ────────────────────────────────────────────────
  { id: 'gurame-asam-manis', name: 'Gurame Asam Manis', category: 'Makanan', subcategory: 'Fish', price: 40000, description: 'Gurame goreng tepung, saus asam manis, nasi' },
  { id: 'gurame-kremes-besar', name: 'Gurame Kremes/Bakar Besar', category: 'Makanan', subcategory: 'Fish', price: 40000, description: 'Sudah sama nasi' },
  { id: 'gurame-kremes-sedang', name: 'Gurame Kremes/Bakar Sedang', category: 'Makanan', subcategory: 'Fish', price: 35000, description: 'Sudah sama nasi' },
  { id: 'pecak-gurame', name: 'Pecak Gurame', category: 'Makanan', subcategory: 'Fish', price: 40000, description: 'Gurame goreng, kuah santan khas Tebunan, nasi' },
  { id: 'pecak-nila', name: 'Pecak Nila', category: 'Makanan', subcategory: 'Fish', price: 35000, description: 'Nila goreng, kuah santan khas Tebunan, nasi' },
  { id: 'nila-kremes-bakar', name: 'Nila Kremes/Bakar', category: 'Makanan', subcategory: 'Fish', price: 30000, description: 'Sudah sama nasi' },
  { id: 'nila-asam-manis', name: 'Nila Asam Manis', category: 'Makanan', subcategory: 'Fish', price: 35000, description: 'Nila goreng tepung, saus asam manis, nasi' },
  { id: 'lele-kremes', name: 'Lele Kremes', category: 'Makanan', subcategory: 'Fish', price: 28000, description: 'Sudah sama nasi' },
  { id: 'lele-bakar', name: 'Lele Bakar', category: 'Makanan', subcategory: 'Fish', price: 25000, description: 'Sudah sama nasi' },

  // ── RICE BOWL ───────────────────────────────────────────
  { id: 'ricebowl-spicy-wings', name: 'Rice Bowl Spicy Wings', category: 'Makanan', subcategory: 'Rice Bowl', price: 25000, description: 'Sayap ayam goreng, saus pedas' },
  { id: 'ricebowl-chicken-katsu', name: 'Rice Bowl Chicken Katsu', category: 'Makanan', subcategory: 'Rice Bowl', price: 25000, description: 'Ayam fillet tepung, saus asam manis' },
  { id: 'ricebowl-beef-teriyaki', name: 'Rice Bowl Beef Teriyaki', category: 'Makanan', subcategory: 'Rice Bowl', price: 30000, description: 'Daging slice, saus teriyaki' },

  // ── TRADITIONAL SWEET BITES ──────────────────────────────
  { id: 'caramel-banana', name: 'Caramel Banana', category: 'Makanan', subcategory: 'Traditional Sweet Bites', price: 20000 },
  { id: 'choco-roll-banana', name: 'Choco Roll Banana', category: 'Makanan', subcategory: 'Traditional Sweet Bites', price: 20000 },
  { id: 'singkong-keju', name: 'Singkong Keju/Original', category: 'Makanan', subcategory: 'Traditional Sweet Bites', price: 15000 },
  { id: 'crispy-banana', name: 'Crispy Banana', category: 'Makanan', subcategory: 'Traditional Sweet Bites', price: 20000 },
  { id: 'choco-roll-tape', name: 'Choco Roll Tape', category: 'Makanan', subcategory: 'Traditional Sweet Bites', price: 20000 },
  { id: 'pisang-bakar', name: 'Pisang Bakar', category: 'Makanan', subcategory: 'Traditional Sweet Bites', price: 15000 },

  // ── SAVORY BITES ────────────────────────────────────────
  { id: 'mix-platter', name: 'Mix Platter', category: 'Makanan', subcategory: 'Savory Bites', price: 25000, description: 'Kentang, pangsit, bakso ikan, nugget' },
  { id: 'burger', name: 'Burger', category: 'Makanan', subcategory: 'Savory Bites', price: 18000 },
  { id: 'kentang-goreng', name: 'Kentang Goreng', category: 'Makanan', subcategory: 'Savory Bites', price: 15000 },
  { id: 'tahu-bakso-ikan', name: 'Tahu Bakso Ikan', category: 'Makanan', subcategory: 'Savory Bites', price: 15000 },
  { id: 'maryam-cokju', name: 'Maryam Cokju', category: 'Makanan', subcategory: 'Savory Bites', price: 15000 },
  { id: 'pangsit-ebi', name: 'Pangsit Ebi', category: 'Makanan', subcategory: 'Savory Bites', price: 15000 },
  { id: 'roti-bakar-cokju', name: 'Roti Bakar Cokju', category: 'Makanan', subcategory: 'Savory Bites', price: 15000 },
  { id: 'onion-ring', name: 'Onion Ring', category: 'Makanan', subcategory: 'Savory Bites', price: 18000 },
  { id: 'jamur-crispy', name: 'Jamur Crispy', category: 'Makanan', subcategory: 'Savory Bites', price: 15000 },
  { id: 'sosis-bakar', name: 'Sosis Bakar', category: 'Makanan', subcategory: 'Savory Bites', price: 15000 },
  { id: 'nugget', name: 'Nugget', category: 'Makanan', subcategory: 'Savory Bites', price: 15000 },
  { id: 'mendoan', name: 'Mendoan', category: 'Makanan', subcategory: 'Savory Bites', price: 12000 },

  // ── ES TELER & DAWET ────────────────────────────────────
  { id: 'es-teler-ice-cream', name: 'Es Teler Ice Cream', category: 'Makanan', subcategory: 'Es Teler & Dawet', price: 25000, description: 'Creamy, ice cream, agar-agar, sagu, cincau, alpukat, nangka' },
  { id: 'es-teler-durian', name: 'Es Teler Durian', category: 'Makanan', subcategory: 'Es Teler & Dawet', price: 25000, description: 'Creamy, durian, agar-agar, sagu, cincau, alpukat, nangka' },
  { id: 'es-teler-cheese', name: 'Es Teler Cheese', category: 'Makanan', subcategory: 'Es Teler & Dawet', price: 22000, description: 'Creamy, cheese, agar-agar, sagu, cincau, alpukat, nangka' },
  { id: 'es-teler-tebunan', name: 'Es Teler Tebunan', category: 'Makanan', subcategory: 'Es Teler & Dawet', price: 18000, description: 'Creamy, agar-agar, sagu, cincau, alpukat, nangka' },
  { id: 'es-dawet-durian', name: 'Es Dawet Durian', category: 'Makanan', subcategory: 'Es Teler & Dawet', price: 25000, description: 'Creamy, durian dawet, sagu, cincau, alpukat, nangka' },
  { id: 'es-dawet-tebunan', name: 'Es Dawet Tebunan', category: 'Makanan', subcategory: 'Es Teler & Dawet', price: 18000, description: 'Creamy, dawet, sagu, cincau, alpukat, nangka' },
]

export const subcategoryOrder: Record<string, string[]> = {
  Minuman: [
    'Coffee', 'Manual Brew', 'Non Coffee',
    'Sehat Series', 'Tea Series', 'Yakult Series',
    'Sparkling', 'Kopsu', 'Signature Blend', 'Latte', 'Frappe', 'Smoothies',
    'Juice & Drinks',
  ],
  Makanan: [
    'Signature', 'Sedepan Nusantara', 'Beef & Chick', 'Hemat Merakyat',
    'Steak', 'Fish', 'Rice Bowl',
    'Traditional Sweet Bites', 'Savory Bites', 'Es Teler & Dawet',
  ],
}
